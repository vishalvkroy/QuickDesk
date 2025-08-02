import Ticket from '../models/Ticket.js';
import Customer from '../models/Customer.js';
import User from '../models/User.js';

// Get overall dashboard statistics
export const getDashboardStats = async (req, res, next) => {
  try {
    // Get date range (default: last 30 days)
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - 30);

    // Total tickets
    const totalTickets = await Ticket.countDocuments();
    const newTickets = await Ticket.countDocuments({ 
      createdAt: { $gte: startDate } 
    });

    // Ticket status breakdown
    const statusStats = await Ticket.aggregate([
      {
        $group: {
          _id: '$status',
          count: { $sum: 1 }
        }
      }
    ]);

    // Priority breakdown
    const priorityStats = await Ticket.aggregate([
      {
        $group: {
          _id: '$priority',
          count: { $sum: 1 }
        }
      }
    ]);

    // Average resolution time
    const resolutionStats = await Ticket.aggregate([
      {
        $match: { 'resolution.resolvedAt': { $exists: true } }
      },
      {
        $group: {
          _id: null,
          avgResolutionTime: { $avg: '$resolution.resolutionTime' },
          totalResolved: { $sum: 1 }
        }
      }
    ]);

    // Customer satisfaction
    const satisfactionStats = await Ticket.aggregate([
      {
        $match: { 'satisfaction.rating': { $exists: true } }
      },
      {
        $group: {
          _id: null,
          avgSatisfaction: { $avg: '$satisfaction.rating' },
          totalRatings: { $sum: 1 }
        }
      }
    ]);

    // Active customers
    const totalCustomers = await Customer.countDocuments();
    const activeCustomers = await Customer.countDocuments({ 
      status: 'active',
      lastActivity: { $gte: startDate }
    });

    // Response time metrics
    const responseStats = await Ticket.aggregate([
      {
        $match: { firstResponseAt: { $exists: true } }
      },
      {
        $addFields: {
          responseTimeMinutes: {
            $divide: [
              { $subtract: ['$firstResponseAt', '$createdAt'] },
              1000 * 60
            ]
          }
        }
      },
      {
        $group: {
          _id: null,
          avgResponseTime: { $avg: '$responseTimeMinutes' },
          totalResponded: { $sum: 1 }
        }
      }
    ]);

    res.status(200).json({
      status: 'success',
      data: {
        overview: {
          totalTickets,
          newTickets,
          totalCustomers,
          activeCustomers,
          avgResolutionTime: resolutionStats[0]?.avgResolutionTime || 0,
          avgResponseTime: responseStats[0]?.avgResponseTime || 0,
          avgSatisfaction: satisfactionStats[0]?.avgSatisfaction || 0,
          totalResolved: resolutionStats[0]?.totalResolved || 0,
          totalRatings: satisfactionStats[0]?.totalRatings || 0
        },
        statusBreakdown: statusStats,
        priorityBreakdown: priorityStats
      }
    });
  } catch (err) {
    next(err);
  }
};

// Get detailed ticket analytics
export const getTicketAnalytics = async (req, res, next) => {
  try {
    const { period = 30 } = req.query;
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - parseInt(period));

    // Tickets created over time
    const ticketTrends = await Ticket.aggregate([
      {
        $match: { createdAt: { $gte: startDate } }
      },
      {
        $group: {
          _id: {
            year: { $year: '$createdAt' },
            month: { $month: '$createdAt' },
            day: { $dayOfMonth: '$createdAt' }
          },
          count: { $sum: 1 }
        }
      },
      {
        $sort: { '_id.year': 1, '_id.month': 1, '_id.day': 1 }
      }
    ]);

    // Category breakdown
    const categoryStats = await Ticket.aggregate([
      {
        $group: {
          _id: '$category',
          count: { $sum: 1 },
          avgResolutionTime: { $avg: '$resolution.resolutionTime' }
        }
      }
    ]);

    // Channel breakdown
    const channelStats = await Ticket.aggregate([
      {
        $group: {
          _id: '$channel',
          count: { $sum: 1 }
        }
      }
    ]);

    // SLA breach analysis
    const slaStats = await Ticket.aggregate([
      {
        $group: {
          _id: '$sla.breached',
          count: { $sum: 1 }
        }
      }
    ]);

    res.status(200).json({
      status: 'success',
      data: {
        ticketTrends,
        categoryStats,
        channelStats,
        slaStats
      }
    });
  } catch (err) {
    next(err);
  }
};

// Get customer insights
export const getCustomerInsights = async (req, res, next) => {
  try {
    // Top customers by ticket volume
    const topCustomers = await Customer.aggregate([
      {
        $sort: { totalTickets: -1 }
      },
      {
        $limit: 10
      },
      {
        $project: {
          name: 1,
          email: 1,
          company: 1,
          totalTickets: 1,
          resolvedTickets: 1,
          satisfaction: 1,
          resolutionRate: {
            $cond: {
              if: { $gt: ['$totalTickets', 0] },
              then: { $divide: ['$resolvedTickets', '$totalTickets'] },
              else: 0
            }
          }
        }
      }
    ]);

    // Customer satisfaction distribution
    const satisfactionDistribution = await Customer.aggregate([
      {
        $match: { satisfaction: { $exists: true, $ne: null } }
      },
      {
        $group: {
          _id: '$satisfaction',
          count: { $sum: 1 }
        }
      },
      {
        $sort: { '_id': 1 }
      }
    ]);

    // Customer status breakdown
    const statusBreakdown = await Customer.aggregate([
      {
        $group: {
          _id: '$status',
          count: { $sum: 1 }
        }
      }
    ]);

    res.status(200).json({
      status: 'success',
      data: {
        topCustomers,
        satisfactionDistribution,
        statusBreakdown
      }
    });
  } catch (err) {
    next(err);
  }
};

// Get agent performance metrics
export const getAgentPerformance = async (req, res, next) => {
  try {
    // Agent ticket assignment and resolution stats
    const agentStats = await Ticket.aggregate([
      {
        $match: { assignedTo: { $exists: true, $ne: null } }
      },
      {
        $group: {
          _id: '$assignedTo',
          totalAssigned: { $sum: 1 },
          resolved: {
            $sum: {
              $cond: [{ $eq: ['$status', 'resolved'] }, 1, 0]
            }
          },
          avgResolutionTime: { $avg: '$resolution.resolutionTime' },
          avgSatisfaction: { $avg: '$satisfaction.rating' }
        }
      },
      {
        $lookup: {
          from: 'users',
          localField: '_id',
          foreignField: '_id',
          as: 'agent'
        }
      },
      {
        $unwind: '$agent'
      },
      {
        $project: {
          agentName: '$agent.name',
          agentEmail: '$agent.email',
          totalAssigned: 1,
          resolved: 1,
          resolutionRate: {
            $cond: {
              if: { $gt: ['$totalAssigned', 0] },
              then: { $divide: ['$resolved', '$totalAssigned'] },
              else: 0
            }
          },
          avgResolutionTime: 1,
          avgSatisfaction: 1
        }
      },
      {
        $sort: { resolutionRate: -1 }
      }
    ]);

    // Response time by agent
    const responseTimeStats = await Ticket.aggregate([
      {
        $match: { 
          assignedTo: { $exists: true, $ne: null },
          firstResponseAt: { $exists: true }
        }
      },
      {
        $addFields: {
          responseTimeMinutes: {
            $divide: [
              { $subtract: ['$firstResponseAt', '$createdAt'] },
              1000 * 60
            ]
          }
        }
      },
      {
        $group: {
          _id: '$assignedTo',
          avgResponseTime: { $avg: '$responseTimeMinutes' },
          totalResponded: { $sum: 1 }
        }
      },
      {
        $lookup: {
          from: 'users',
          localField: '_id',
          foreignField: '_id',
          as: 'agent'
        }
      },
      {
        $unwind: '$agent'
      },
      {
        $project: {
          agentName: '$agent.name',
          avgResponseTime: 1,
          totalResponded: 1
        }
      }
    ]);

    res.status(200).json({
      status: 'success',
      data: {
        agentStats,
        responseTimeStats
      }
    });
  } catch (err) {
    next(err);
  }
};
