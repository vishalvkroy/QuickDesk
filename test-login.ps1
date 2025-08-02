$body = '{"email":"test123@example.com","password":"testpassword123"}'

try {
    $response = Invoke-WebRequest -Uri "http://localhost:5000/api/auth/login" -Method POST -Body $body -ContentType "application/json" -UseBasicParsing
    Write-Output "Login Success Response:"
    Write-Output $response.Content
} catch {
    Write-Output "Login Error Response:"
    Write-Output "Status Code: $($_.Exception.Response.StatusCode.value__)"
    Write-Output "Status Description: $($_.Exception.Response.StatusDescription)"
    
    if ($_.Exception.Response.ContentLength -gt 0) {
        $stream = $_.Exception.Response.GetResponseStream()
        $reader = New-Object System.IO.StreamReader($stream)
        $responseBody = $reader.ReadToEnd()
        Write-Output "Response Body: $responseBody"
        $reader.Close()
        $stream.Close()
    }
}
