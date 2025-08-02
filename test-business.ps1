$body = '{"name":"Business Owner","email":"business@example.com","password":"testpassword123","userType":"business","businessName":"Test Business","businessType":"Technology","position":"CEO","phoneNumber":"+1234567890"}'

try {
    $response = Invoke-WebRequest -Uri "http://localhost:5000/api/auth/signup" -Method POST -Body $body -ContentType "application/json" -UseBasicParsing
    Write-Output "Business Registration Success:"
    Write-Output $response.Content
} catch {
    Write-Output "Business Registration Error:"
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
