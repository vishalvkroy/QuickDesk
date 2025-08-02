# First login to get a token
$loginBody = '{"email":"test123@example.com","password":"testpassword123"}'
$loginResponse = Invoke-WebRequest -Uri "http://localhost:5000/api/auth/login" -Method POST -Body $loginBody -ContentType "application/json" -UseBasicParsing
$loginData = $loginResponse.Content | ConvertFrom-Json
$token = $loginData.token

# Create a ticket
$ticketBody = '{"subject":"Test Support Ticket","description":"This is a test ticket for the help desk system","priority":"medium","category":"technical","businessId":"688df3f0e87f1fc3bf61e90d"}'
$headers = @{
    "Authorization" = "Bearer $token"
    "Content-Type" = "application/json"
}

try {
    $response = Invoke-WebRequest -Uri "http://localhost:5000/api/tickets" -Method POST -Body $ticketBody -Headers $headers -UseBasicParsing
    Write-Output "Ticket Creation Success:"
    Write-Output $response.Content
} catch {
    Write-Output "Ticket Creation Error:"
    Write-Output "Status Code: $($_.Exception.Response.StatusCode.value__)"
    
    if ($_.Exception.Response.ContentLength -gt 0) {
        $stream = $_.Exception.Response.GetResponseStream()
        $reader = New-Object System.IO.StreamReader($stream)
        $responseBody = $reader.ReadToEnd()
        Write-Output "Response Body: $responseBody"
        $reader.Close()
        $stream.Close()
    }
}
