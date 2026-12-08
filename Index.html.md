# Client Review Page

## index.html

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Client Links</title>
  <style>
    body { font-family: Arial, sans-serif; background: #f5f5f5; margin: 0; padding: 20px; }
    .card { background: #fff; max-width: 420px; margin: 0 auto; padding: 24px; border-radius: 12px; box-shadow: 0 2px 8px rgba(0,0,0,0.1); }
    h1 { font-size: 22px; text-align: center; }
    a.button { display: block; background: #1a73e8; color: #fff; text-decoration: none; padding: 14px; margin: 12px 0; border-radius: 8px; text-align: center; }
    .wifi { background: #eef3fb; padding: 12px; border-radius: 8px; margin-top: 16px; }
  </style>
</head>
<body>
  <div class="card">
    <h1 id="business">Loading...</h1>
    <a class="button" id="google" href="#">Leave a Google Review</a>
    <a class="button" id="instagram" href="#">Instagram</a>
    <a class="button" id="menu" href="#">View Menu</a>
    <div class="wifi">
      <strong>Wi-Fi</strong>
      <p>Network: <span id="wifi-name"></span></p>
      <p>Password: <span id="wifi-pass"></span></p>
    </div>
  </div>
  <script src="clients.js"></script>
  <script>
    const params = new URLSearchParams(window.location.search);
    const client = clients[params.get("client")];
    if (client) {
      document.getElementById("business").textContent = client.name;
      document.getElementById("google").href = client.google;
      document.getElementById("instagram").href = client.instagram;
      document.getElementById("menu").href = client.menu;
      document.getElementById("wifi-name").textContent = client.wifiName;
      document.getElementById("wifi-pass").textContent = client.wifiPass;
    } else {
      document.getElementById("business").textContent = "Client not found";
    }
  </script>
</body>
</html>
```

## clients.js

```javascript
const clients = {
  "demo1": {
    name: "Demo Client One",
    google: "https://g.page/r/YOUR-REVIEW-LINK",
    instagram: "https://instagram.com/yourhandle",
    menu: "https://example.com/menu.pdf",
    wifiName: "ClientWiFi",
    wifiPass: "password123"
  }
};
```

To add a client, copy the demo1 block, give it a new key like demo2, and fill in their details. Each tag then points to the page with ?client=demo2 at the end.
