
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

GET is used to request information from a server.

| Request | Method | Status code |
|---|---|---|
| Page (`/sdg-local-impact/`) | TODO | TODO |
| `data.json` | TODO | TODO |

TODO: fill in from the Network tab on the live site and add the screenshots here.

## 3. Response Headers

Response headers provide additional information about the server's response.

| Header | Value on my live site | Meaning |
|---|---|---|
| Content-Type | TODO | Describes the type of content returned by the server. |
| Cache-Control | TODO | Tells the browser how long it may reuse its stored copy. |
| Last-Modified | TODO | When the file was last changed on the server. |

## 4. Browser Caching

Browser caching stores copies of website resources to help load websites faster.

On a later visit, the browser may use a cached resource instead of downloading it again.

TODO: reload the live site, then write down which of these I saw for each file:
- 200 OK: The server successfully returned the resource.
- 304 Not Modified: The cached resource has not changed, so the browser can reuse its stored copy.
- (from memory cache) or (from disk cache): The browser used its stored copy without asking the server.

On my second reload, the data.json request showed 200 OK (from disk cache), meaning the browser used its locally stored copy.

On an earlier load, the page request showed 304 Not Modified.

## 5. URL Anatomy

A URL identifies the location of a resource on the internet.

My page URL:

https://gurungpema928-rgb.github.io/sdg-local-impact/

- Scheme: `https` (the encrypted version of HTTP)
- Host: `gurungpema928-rgb.github.io` (the name DNS turns into an IP address)
- Path: `/sdg-local-impact/` (the repository; the server returns its `index.html`)

## 6. DNS Lookup

DNS stands for Domain Name System.

DNS translates a domain name into an IP address.

Command:

```
nslookup gurungpema928-rgb.github.io
```

TODO: paste the result and screenshot here.

## 7. Static vs Dynamic Websites

**Static Website:**

A static website uses files such as HTML, CSS, JavaScript and JSON. The server sends these files to the browser.

**Dynamic Website:**

A dynamic website can generate or change content based on user input, databases or server-side processing.

Green Lamjung is a static website because it uses HTML, CSS, JavaScript and JSON without a backend server or database. JavaScript makes parts of the page interactive in the browser.


## 8. Evidence and Screenshots

The following screenshots were captured while testing my published website.

1. `images/network-page.png` – Network tab showing the website page request.
2. `images/network-data.png` – Network tab showing the data.json request.
3. `images/network-headers.png` – Response headers of data.json.
4. `images/network-second-load.png` – Second-load caching behaviour.
5. `images/nslookup.png` – PowerShell output showing the nslookup result.
