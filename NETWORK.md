# Network Documentation – Green Lamjung

## 1. HTTP Request and Response

HTTP stands for Hypertext Transfer Protocol.

When a user opens the Green Lamjung website, the browser sends an HTTP request to the server. The server responds by sending the website files.

The browser requests files such as:
- `index.html`
- `style.css`
- `script.js`
- `data.json`

## 2. HTTP Method and Status Code

GET is used to request information from a server.

The following results were observed in the Network tab while testing the live website.

| Request | Method | Status code |
|---|---|---|
| Page (`/sdg-local-impact/`) | GET | 304 Not Modified |
| `data.json` | GET | 200 OK (from disk cache) |

The page request returned 304 Not Modified, meaning the browser's cached copy could be reused because the resource had not changed.

The `data.json` request returned 200 OK (from disk cache), meaning the browser loaded the file from its local disk cache.

## 3. Response Headers

Response headers provide additional information about the server's response.

The following headers were observed for `data.json` on my live website.

| Header | Value on my live site | Meaning |
|---|---|---|
| Content-Type | `application/json; charset=utf-8` | Describes the content as JSON using UTF-8 encoding. |
| Cache-Control | `max-age=600` | Allows the browser to reuse the cached resource for 600 seconds (10 minutes). |
| Last-Modified | `Wed, 16 Dec 2026 12:18:07 GMT` | Shows when the file was last modified on the server. |

## 4. Browser Caching

Browser caching stores copies of website resources to help load websites faster and reduce unnecessary downloads.

During testing, I observed the following caching behaviour:

- The page request showed **304 Not Modified**. This means the browser already had a cached copy, and the server confirmed that the resource had not changed.
- On the second reload, the `data.json` request showed **200 OK (from disk cache)**. This means the browser loaded the JSON file from its local disk cache instead of downloading it again.

These results show that browser caching helps improve website loading performance by reusing previously stored resources.

## 5. URL Anatomy

A URL identifies the location of a resource on the internet.

My page URL:

https://gurungpema928-rgb.github.io/sdg-local-impact/

- Scheme: `https` (the encrypted version of HTTP)
- Host: `gurungpema928-rgb.github.io` (the name DNS turns into an IP address)
- Path: `/sdg-local-impact/` (the repository; the server returns its `index.html`)

## 6. DNS Lookup

DNS stands for Domain Name System. It translates a domain name into IP addresses so that browsers can locate the server hosting a website.

**Command:**

```text
nslookup gurungpema928-rgb.github.io
```

**Addresses returned:**

```text
2606:50c0:8003::153
2606:50c0:8002::153
2606:50c0:8001::153
2606:50c0:8000::153
185.199.111.153
185.199.110.153
185.199.109.153
185.199.108.153
```

The lookup successfully resolved the GitHub Pages domain into IPv6 and IPv4 addresses. GitHub Pages is a static hosting service that serves files such as HTML, CSS, JavaScript and JSON to visitors. JavaScript can still make the website interactive in the browser.

## 7. Static vs Dynamic Websites

**Static Website:**

A static website uses files such as HTML, CSS, JavaScript and JSON. The server sends these files to the browser.

**Dynamic Website:**

A dynamic website can generate or change content based on user input, databases or server-side processing.

Green Lamjung is a static website because it uses HTML, CSS, JavaScript and JSON without a backend server or database. JavaScript makes parts of the page interactive in the browser.

## 8. Evidence and Screenshots

The following screenshots were captured while testing my published website.

1. `images/network-page.png` – Network tab showing the website page request.
2. `images/network-data.png` – Network tab showing the `data.json` request.
3. `images/network-headers.png` – Response headers of `data.json`.
4. `images/network-second-load.png` – Second-load caching behaviour.
5. `images/nslookup.png` – PowerShell output showing the nslookup result.