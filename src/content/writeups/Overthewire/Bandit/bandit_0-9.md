---
title: Bandit Level 0 - 9
date: 2026-12-09
category: linux
tags: [linux, ssh]
description: Dua tien day
thumbnail: Overthewirekitten.png
---

# Level 0 - 1

## Goal

### Log in the game

- Server: bandit.labs.overthewire.org
- Port: 2220
- Username: bandit0
- Password: bandit0

## Solution

### Using the command below

```ssh bandit0@bandit.labs.overthewire.org -p 2220 ```

- With the given password, I can log in to the first Bandit level.

<img width="1238" height="815" alt="image" src="https://github.com/user-attachments/assets/cd3b2b32-fb92-4a6d-b32a-d05b61119b02" />

### Then read the ```readme``` file with the following command

``` cat readme ```

#### Output

```
Congratulations on your first steps into the bandit game!!
Please make sure you have read the rules at https://overthewire.org/rules/
If you are following a course, workshop, walkthrough or other educational activity,
please inform the instructor about the rules as well and encourage them to
contribute to the OverTheWire community so we can keep these games free!

The password you are looking for is: 6y2kwnwK6grgvwvpvLaa2T1cpFEKOhNR
```

### Password: ```6y2kwnwK6grgvwvpvLaa2T1cpFEKOhNR```

# Level 1 - 2

## Goal

#### Find the password in a file called ```readme``` located in the home directory

- Password found in the previous level: 6y2kwnwK6grgvwvpvLaa2T1cpFEKOhNR

## Solution

- I use the ```ls -la``` command to view all files in the directory, and there is a file named ```-```.
- However, running ```cat -``` does not read the file because ```cat``` treats ```-``` as standard input (stdin).
- To read it, I add ```./``` before the filename:
``` cat ./-```

### Password: ```PK8fYLZg2hnHSz83plBL1iEPKdD3QToB```

# Level 2 - 3

## Goal

#### Find the password for the next level located in a file called ```--spaces in this filename``` in the home directory

- Password found in the previous level: PK8fYLZg2hnHSz83plBL1iEPKdD3QToB

## Solution

- As in the previous level, I use ```ls -la``` to view all the files in the directory.
- I find a file named ```--spaces in this filename--```.
- Since the filename contains spaces, running ```cat ./--spaces in this filename--``` without escaping them will not work. I use ```\``` before each space:
```bash
cat ./--spaces\ in\ this\ filename--
```

### Password: ```7ZZ2LFrykP2zEyvBl4m3clcL7tGYJPME```

# Level 3 - 4

## Goal

#### Find the password stored in a hidden file in the ```inhere``` directory

- Password found in the previous level: 7ZZ2LFrykP2zEyvBl4m3clcL7tGYJPME

## Solution

- Since the file is hidden in the ```inhere``` directory, I use ```ls -la inhere``` to display it. The output is shown below:
 <img width="999" height="148" alt="image" src="https://github.com/user-attachments/assets/662d782a-80d7-44c7-9b64-35ff295a4539" />
- The output shows a hidden file named ```...Hiding-From-You```. I then use the following command to read it:
```cat inhere/...Hiding-From-You```

### Password: ```xzTXq1rDJQVVAzdv5cHq1TQytTWufAMq```

# Level 4 - 5

## Goal

#### Find the password stored in the only human-readable file in the inhere directory.

- Password found in the previous level: xzTXq1rDJQVVAzdv5cHq1TQytTWufAMq

## Solution

- First, I use ```cd inhere``` to enter the ```inhere``` directory.
- Then, I use ```ls -la``` to list all the files in the directory.
```bash
total 48
-rw-r----- 1 bandit5 bandit4   33 Jun 24 14:59 -file00
-rw-r----- 1 bandit5 bandit4   33 Jun 24 14:59 -file01
-rw-r----- 1 bandit5 bandit4   33 Jun 24 14:59 -file02
-rw-r----- 1 bandit5 bandit4   33 Jun 24 14:59 -file03
-rw-r----- 1 bandit5 bandit4   33 Jun 24 14:59 -file04
-rw-r----- 1 bandit5 bandit4   33 Jun 24 14:59 -file05
-rw-r----- 1 bandit5 bandit4   33 Jun 24 14:59 -file06
-rw-r----- 1 bandit5 bandit4   33 Jun 24 14:59 -file07
-rw-r----- 1 bandit5 bandit4   33 Jun 24 14:59 -file08
-rw-r----- 1 bandit5 bandit4   33 Jun 24 14:59 -file09
drwxr-xr-x 2 root    root    4096 Jun 24 14:59 .
drwxr-xr-x 3 root    root    4096 Jun 24 14:59 ..
```
- I could use ```cat``` on each file individually to find the password, but that would be time-consuming and inefficient. Instead, I use ```file ./*``` to check the file types. The output looks like this:
```bash
/-file00: data
./-file01: data
./-file02: OpenPGP Secret Key
./-file03: data
./-file04: data
./-file05: data
./-file06: Non-ISO extended-ASCII text, with NEL line terminators
./-file07: ASCII text
./-file08: data
./-file09: data
```
- I notice that ```-file07``` is an ASCII text file, so I use ```cat ./-file07``` to read it and find the next level’s password.
- <img width="580" height="60" alt="image" src="https://github.com/user-attachments/assets/efd336fe-53a4-4da1-a249-6cba66ac1f4d" />

### Password: ```6C7h9GD8M6ai5nr7wo1RonrzFjj9yIrG```

# Level 5 - 6

## Goal

#### Find the password stored in a file somewhere under the inhere directory and has all of the following properties:

#### - human-readable

#### - 1033 bytes in size

#### - not executable

- Password found in the previous level: 6C7h9GD8M6ai5nr7wo1RonrzFjj9yIrG

## Solution

- As in the previous level (4–5), I enter the ```inhere``` directory with ```cd inhere``` and list its contents.
```bash
bandit5@bandit:~/inhere$ ls -la
total 88
drwxr-x--- 22 root bandit5 4096 Jun 24 14:59 .
drwxr-xr-x  3 root root    4096 Jun 24 14:59 ..
drwxr-x---  2 root bandit5 4096 Jun 24 14:59 maybehere00
drwxr-x---  2 root bandit5 4096 Jun 24 14:59 maybehere01
drwxr-x---  2 root bandit5 4096 Jun 24 14:59 maybehere02
drwxr-x---  2 root bandit5 4096 Jun 24 14:59 maybehere03
drwxr-x---  2 root bandit5 4096 Jun 24 14:59 maybehere04
drwxr-x---  2 root bandit5 4096 Jun 24 14:59 maybehere05
drwxr-x---  2 root bandit5 4096 Jun 24 14:59 maybehere06
drwxr-x---  2 root bandit5 4096 Jun 24 14:59 maybehere07
drwxr-x---  2 root bandit5 4096 Jun 24 14:59 maybehere08
drwxr-x---  2 root bandit5 4096 Jun 24 14:59 maybehere09
drwxr-x---  2 root bandit5 4096 Jun 24 14:59 maybehere10
drwxr-x---  2 root bandit5 4096 Jun 24 14:59 maybehere11
drwxr-x---  2 root bandit5 4096 Jun 24 14:59 maybehere12
drwxr-x---  2 root bandit5 4096 Jun 24 14:59 maybehere13
drwxr-x---  2 root bandit5 4096 Jun 24 14:59 maybehere14
drwxr-x---  2 root bandit5 4096 Jun 24 14:59 maybehere15
drwxr-x---  2 root bandit5 4096 Jun 24 14:59 maybehere16
drwxr-x---  2 root bandit5 4096 Jun 24 14:59 maybehere17
drwxr-x---  2 root bandit5 4096 Jun 24 14:59 maybehere18
drwxr-x---  2 root bandit5 4096 Jun 24 14:59 maybehere19
```
- I use the following command to find the file that matches all the given conditions:
```bash
find . -type f -size 1033c ! -executable
```
- ```-type f``` limits the results to regular files, ```-size 1033c``` selects files that are exactly 1033 bytes, and ```! -executable``` excludes executable files. Here is the output:
```bash
./maybehere07/.file2
```
- I can now use ```cat``` to read the matching file and retrieve the password.

### Password: ```pXa26xhMWaC2SvDotA4r9EgZkulOeSBW```

# Level 6 - 7

## Goal

#### Find the password for the next level, which is stored somewhere on the server and has all of the following properties:

#### - Owned by user bandit7

#### - Owned by group bandit6

#### - 33 bytes in size

- Password found in the previous level: pXa26xhMWaC2SvDotA4r9EgZkulOeSBW

## Solution

- Based on the given properties, I use ```find``` with the following options:
```bash
find /* -user bandit7 -size 33c -group bandit6
```
- However, the output contains many ```Permission denied``` messages:
```bash
find: ‘/boot/efi’: Permission denied
find: ‘/boot/lost+found’: Permission denied
find: ‘/dev/mqueue’: Permission denied
find: ‘/dev/shm’: Permission denied
find: ‘/drifter/drifter14_src/axTLS’: Permission denied
find: ‘/etc/xinetd.d’: Permission denied
find: ‘/etc/credstore.encrypted’: Permission denied
find: ‘/etc/credstore’: Permission denied
find: ‘/etc/multipath’: Permission denied
find: ‘/etc/polkit-1/rules.d’: Permission denied
find: ‘/etc/stunnel’: Permission denied
find: ‘/etc/sudoers.d’: Permission denied
find: ‘/etc/ssl/private’: Permission denied
find: ‘/home/ubuntu’: Permission denied
and so on...
```
- Instead of scrolling through all these messages, I add ```2>/dev/null``` to hide the ```Permission denied``` errors.
```bash
find -user bandit7 -size 33c -group bandit6 2>/dev/null
```
- Output: ```./var/lib/dpkg/info/bandit7.password```
- I then use ```cat``` with the path above to read the next level’s password.

### Password: ```Bmnnvf82KzQlfxgAI2d1zYbr1u9pr3E3```

# Level 7 - 8

## Goal

#### Find the password for the next level stored in the file data.txt next to the word millionth

- Password found in the previous level: Bmnnvf82KzQlfxgAI2d1zYbr1u9pr3E3

## Solution

- The phrase “next to the word millionth” gives me a pattern to search for. I use ```grep``` to find the matching line:
```bash
grep millionth data.txt
```
- Output:
<img width="737" height="106" alt="image" src="https://github.com/user-attachments/assets/922b2efb-ea8c-4bfd-9c63-c2ec817e9d28" />

### Password: ```VR1ljMayciFxbnUokuQmJFw6QC9VKtub```

# Level 8 - 9

## Goal

#### Find the password stored in the file data.txt and is the only line of text that occurs only once

- Password found in the previous level: VR1ljMayciFxbnUokuQmJFw6QC9VKtub

## Solution

- First, I use ```cat``` to read the file, but it contains a large number of lines.
``` bash
9E3UGT9z02VsqTV4nvnLWD5pOCYpeMpu
O5ffmD1gTxN6wqrVj7s4qCGjViq2Eqa6
I8fJN0v9oiPS7HFj6zQJK32Jyn7mYw2Y
U6fRtWGxxx2JgitTcRpI8Eni5yrBX5uN
vUvJ0fcRGiyPVnxkyQvYT0EPmlYIsUMQ
IbdwbkaNWVGPrvL1xQCatdfRxoDKUxma
1QDbI0z3b488UD7pbhxxzAscVKVGJIqi
vV6s2Yby5gSVRdjhpxtCxVCYgXAcxjaR
xmeI3qSdYRGdE1hnvHojftBAH34FmdVh
and so on...
```
- I then sort the file with ```sort data.txt```. This reveals many repeated lines, as shown below:
```bash
0LTDNpAmqqfuE0FlE0ksGf6c0Kraspzs
0LTDNpAmqqfuE0FlE0ksGf6c0Kraspzs
0LTDNpAmqqfuE0FlE0ksGf6c0Kraspzs
0LTDNpAmqqfuE0FlE0ksGf6c0Kraspzs
0LTDNpAmqqfuE0FlE0ksGf6c0Kraspzs
0LTDNpAmqqfuE0FlE0ksGf6c0Kraspzs
1cKKjk7M0Pl2cPUbYgc9W4307bYC0ohF
1cKKjk7M0Pl2cPUbYgc9W4307bYC0ohF
1cKKjk7M0Pl2cPUbYgc9W4307bYC0ohF
1cKKjk7M0Pl2cPUbYgc9W4307bYC0ohF
1cKKjk7M0Pl2cPUbYgc9W4307bYC0ohF
1PesxCa7cihwvCvzBeKAcjKkjUwp7i2z
1PesxCa7cihwvCvzBeKAcjKkjUwp7i2z
1PesxCa7cihwvCvzBeKAcjKkjUwp7i2z
1PesxCa7cihwvCvzBeKAcjKkjUwp7i2z
1PesxCa7cihwvCvzBeKAcjKkjUwp7i2z
and more...
```
- Since the password occurs only once, I could scroll through the output to find the line that is not repeated. A simpler approach is to use ```uniq -u```:
- ```sort data.txt | uniq -u```
- The ```uniq -u``` command displays only lines that occur once, which gives me the password.
- Output: ```EjmOSvuAu7sGAHqHVcBDPirRe9T03kxl```

### Password: ```EjmOSvuAu7sGAHqHVcBDPirRe9T03kxl```
