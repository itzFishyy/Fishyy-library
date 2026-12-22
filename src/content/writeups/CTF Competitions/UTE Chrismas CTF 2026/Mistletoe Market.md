---
title: Mistletoe Market
date: 2026-12-20
category: web
tags: [XSS, Stored XSS, Filter Bypass]
description: Oh ho ho ho, It's Mistletoes!!
thumbnail: Mistletoes.png
---



## Challenge description
Christmas is coming! A holiday shop has just launched its new website. Can you find a way to get the flag?

Flag format: UTECTF{...}

[dethi1guithisinh.rar](https://ctf.hcmute.edu.vn/files/ea9ef9bddc8b53935dfbf5d7a3f8505f/dethi1guithisinh.rar?token=eyJ1c2VyX2lkIjo5NDAsInRlYW1faWQiOm51bGwsImZpbGVfaWQiOjEyMn0.ayjREw.F03d92-yEHcVlIppiIJlqH9uQlQ)

## Analyzing
- Khi vào web, ở cuối trang có 1 chỗ để nhập email, mình liền thử đại 1 email

> Email: abc@gmail.com

Web trả về 1 đoạn tin

![image](/images/Mistletoe-Market/HywzNwDb7g.png)


- Sau đó mình thử xem qua ```app.py```. Có 1 đoạn mà vừa vào mình đã để ý:
``` python
def blacklist_pass(email):

    blacklist = ["script", "img", "frame", "onerror"]
    email = email.lower()

    if any(bl in email for bl in blacklist):
        return False

    return True
```
Web chặn từ khóa thường thấy trong các payload của XSS, nên mình thử dùng 1 common payload không chứa từ khóa bị chặn, tìm trên [PayloadsAllTheThings](https://github.com/swisskyrepo/PayloadsAllTheThings/tree/master/XSS%20Injection)

```text!
<svg/onload=alert('XSS')>
```
Đây chỉ là 1 payload phổ biến mình chọn vì không dính từ khóa bị chặn của web, nhưng sau đó web lại trả luôn về flag. 

![image](/images/Mistletoe-Market/Bki5YDD-Qg.png)

First blood web ngon an kkk

Sau khi kết thúc giải thì mình thử tìm hiểu kỹ hơn. Xem lại source code, file ```bot.html```:

```html
{% for email in emails %}
    <span>{{ email|safe }}</span><br/>
{% endfor %}
```
Việc sử dụng ```|safe``` ở đây chính là lỗ hổng mà tác giả cố tình để lại. Vì trong ```Jinja2```, mọi ký tự HTML/JS đặc biệt được truyền vào bên trong các dấu ngoặc kép {{...}} đều bị encoded
```text
 - & thành &amp;
 - < thành &lt;
 - > thành &gt;
 - " thành &quot;
 - ' thành &#39;
```
Nhưng việc dùng ```|safe``` ở đây lại tắt ```auto-escape``` đi, từ đó khiến template render bất kì chuỗi HTML thô nào nhận được.

Quay lại với ```app.py```, vẫn còn 1 đoạn đáng lưu ý
```python
try:
        browser.get(f"{HOST}/bot?token={BOT_TOKEN}")

        WebDriverWait(browser, 3).until(EC.alert_is_present())

        alert = browser.switch_to.alert
        alert.accept()
        send_flag(user_ip)
    except Exception as e:
        pass
    finally:
        registered_emails.clear()
        browser.quit()
```
Điều kiện để web trả về flag ở đây chỉ là tìm cách chạy được ```alert```, và khi  ```alert.accept()``` thì web sẽ chạy hàm ```send_flag``` ở trên
```python
def send_flag(user_ip):
    for id, ip in socket_clients.items():
        if ip == user_ip:
            socketio.emit("flag", {"flag": open("flag.txt").read()}, room=id)
```
Payload đã dùng để tìm được flag khi nãy:
```text!
<svg/onload=alert('XSS')>
```
Không dính từ khóa bị blacklist của web nên ta dễ dàng vượt qua và lấy được flag
## Flag
```UTECTF{x55_under_the_tree_2026}```
