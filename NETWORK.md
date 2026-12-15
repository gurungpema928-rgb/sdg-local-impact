
# Network Documentation – Green Lamjung

## 1. HTTP Request and Response

HTTP stands for Hypertext Transfer Protocol.

When a user opens the Green Lamjung website, the browser sends an HTTP request to the server. The server responds by sending the website files.

The browser requests files such as:
- index.html
- style.css
- script.js
- data.json

## 2. HTTP Method and Status Code

**HTTP Method:** GET

GET is used to request information from a server.

**Status Code:** To be recorded from the browser's Developer Tools after testing the live website.

## 3. Response Headers

Response headers provide additional information about the server's response.

I will record three actual response headers from my live website:

| Header | Meaning |
|---|---|
| Content-Type | Describes the type of content returned by the server. |
| Cache-Control | Provides instructions about caching content. |
| Last-Modified | Indicates when a resource was last modified, if provided. |

## 4. Browser Caching

Browser caching stores copies of website resources to help load websites faster.

On a later visit, the browser may use a cached resource instead of downloading it again.

I will check the actual status codes in Developer Tools:
- 200 OK: The server successfully returned the resource.
- 304 Not Modified: The cached resource has not changed, so the browser can reuse its stored copy.

## 5. URL Anatomy

A URL identifies the location of a resource on the internet.

Example:

https://example.com/data.json

- Scheme: https
- Host: example.com
- Path: /data.json

I will replace this example with my actual GitHub Pages website URL after publishing.

## 6. DNS Lookup

DNS stands for Domain Name System.

DNS translates a domain name into an IP address.

I will use the following command in Command Prompt:

nslookup example.com

I will replace example.com with my actual website domain and record the result here.

## 7. Static vs Dynamic Websites

**Static Website:**

A static website uses files such as HTML, CSS, JavaScript and JSON. The server sends these files to the browser.

**Dynamic Website:**

A dynamic website can generate or change content based on user input, databases or server-side processing.

Green Lamjung is a static website because it uses HTML, CSS, JavaScript and JSON without a backend server or database. JavaScript makes parts of the page interactive in the browser.

## 8. Evidence and Screenshots

I will add screenshots after publishing and testing my website.

Required evidence:
1. Network tab showing the index.html request and response.
2. Network tab showing the data.json request and response.
3. Response headers.
4. Second-load caching behaviour.
5. Command Prompt showing the nslookup result.
