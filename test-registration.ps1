$headers = @{"Content-Type" = "application/json"}
$body = @{
    "name" = "Test User"
    "email" = "test@example.com"
    "password" = "testpassword123"
    "userType" = "customer"
} | ConvertTo-Json

try {
    $response = Invoke-RestMethod -Uri "http://localhost:5000/api/auth/signup" -Method POST -Body $body -Headers $headers
    Write-Output "Registration successful:"
    $response | ConvertTo-Json -Depth 3
} catch {
    Write-Output "Registration failed:"
    Write-Output "Status Code: $($_.Exception.Response.StatusCode)"
    Write-Output "Status Description: $($_.Exception.Response.StatusDescription)"
    
    $errorStream = $_.Exception.Response.GetResponseStream()
    $reader = New-Object System.IO.StreamReader($errorStream)
    $errorContent = $reader.ReadToEnd()
    Write-Output "Error Response: $errorContent"
    $reader.Close()
    $errorStream.Close()
}
