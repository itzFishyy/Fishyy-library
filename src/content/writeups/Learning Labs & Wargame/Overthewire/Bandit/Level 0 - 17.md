---
title: Bandit Level 0 - 17
date: 2026-12-09
category: linux
tags: [linux, ssh]
description: Dua tien day
thumbnail: Overthewirekitten.png
---

# Level 0 - 1

## Goal

#### Log in the game

- Server: bandit.labs.overthewire.org
- Port: 2220
- Username: bandit0
- Password: bandit0

## Solution

#### Using the command below

```ssh bandit0@bandit.labs.overthewire.org -p 2220 ```

- With the given password, I can log in to the first Bandit level.

![image](/images/bandit-level-0-9/level-0-9_01.png)

#### Then read the ```readme``` file with the following command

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

## Password
 ```6y2kwnwK6grgvwvpvLaa2T1cpFEKOhNR```

# Level 1 - 2

## Goal

#### Find the password in a file called ```readme``` located in the home directory

- Password found in the previous level: 6y2kwnwK6grgvwvpvLaa2T1cpFEKOhNR

## Solution

- I use the ```ls -la``` command to view all files in the directory, and there is a file named ```-```.
- However, running ```cat -``` does not read the file because ```cat``` treats ```-``` as standard input (stdin).
- To read it, I add ```./``` before the filename:
``` cat ./-```

## Password 
```PK8fYLZg2hnHSz83plBL1iEPKdD3QToB```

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

## Password
 ```7ZZ2LFrykP2zEyvBl4m3clcL7tGYJPME```

# Level 3 - 4

## Goal

#### Find the password stored in a hidden file in the ```inhere``` directory

- Password found in the previous level: 7ZZ2LFrykP2zEyvBl4m3clcL7tGYJPME

## Solution

- Since the file is hidden in the ```inhere``` directory, I use ```ls -la inhere``` to display it. The output is shown below:

 ![image](/images/bandit-level-0-9/level-0-9_02.png)

- The output shows a hidden file named ```...Hiding-From-You```. I then use the following command to read it:
```cat inhere/...Hiding-From-You```

## Password
 ```xzTXq1rDJQVVAzdv5cHq1TQytTWufAMq```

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

![image](/images/bandit-level-0-9/level-0-9_03.png)


## Password
 ```6C7h9GD8M6ai5nr7wo1RonrzFjj9yIrG```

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

## Password
 ```pXa26xhMWaC2SvDotA4r9EgZkulOeSBW```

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

## Password
 ```Bmnnvf82KzQlfxgAI2d1zYbr1u9pr3E3```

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

![image](/images/bandit-level-0-9/level-0-9_04.png)


## Password
 ```VR1ljMayciFxbnUokuQmJFw6QC9VKtub```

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

## Password
 ```EjmOSvuAu7sGAHqHVcBDPirRe9T03kxl```

# Level 9 - 10

## Goal

#### Find the password for the next level with these given properties:

#### - Stored in the file data.txt

#### - A human-readable strings

#### - Preceded by several ‘=’ characters.

- Password found in the previous level: EjmOSvuAu7sGAHqHVcBDPirRe9T03kxl

## Solution

- Based on the given properties, I use ```strings``` to extract readable text from ```data.txt```, which contains many unreadable characters. I can then combine it with ```grep``` to search for strings preceded by several ```=``` characters.
- Output
```bash
========== the
[==p+
=zW}
========== password
Y========== is
k8c=
yo=-
=A@.
.=O],
=l"C"m
j=9$
========== B0s2khmbT9u0geKuOoVGW3JZKhndE3BG
'=5G
```

## Password

```B0s2khmbT9u0geKuOoVGW3JZKhndE3BG```

# Level 10 - 11

## Goal

#### Find the password for the next level stored in the file data.txt, which contains base64 encoded data

- Password found in the previous level: B0s2khmbT9u0geKuOoVGW3JZKhndE3BG

## Solution

- I use ```base64 -d data.txt``` to decode the file:
```bash
bandit10@bandit:~$ base64 -d data.txt
The password is pYfOY6HwUsDj5rL9UvyhU7MCmv8vN5Ro
```

## Password

```pYfOY6HwUsDj5rL9UvyhU7MCmv8vN5Ro```

# Level 11 - 12

## Goal

#### Find the password for the next level stored in the file data.txt, where all lowercase (a-z) and uppercase (A-Z) letters have been rotated by 13 positions

- Password found in the previous level: pYfOY6HwUsDj5rL9UvyhU7MCmv8vN5Ro

## Solution

- Based on the challenge description, I use the following command to retrieve the password:
```cat data.txt | tr 'A-Za-z' 'N-ZA-Mn-za-m'```
- This command combines ```cat``` with ```tr```. The expression ```tr 'A-Za-z' 'N-ZA-Mn-za-m'``` implements ```ROT13```. The first character set defines the uppercase and lowercase letters to translate, while the second defines their replacements.
- Output
```bash
bandit11@bandit:~$ cat data.txt | tr 'A-Za-z' 'N-ZA-Mn-za-m'
The password is GROozWPO8QyN0mGrjUkID0WCYkZiQxrN
```

## Password

```GROozWPO8QyN0mGrjUkID0WCYkZiQxrN```

# Level 12 - 13

## Goal

#### Find the password for the next level stored in the file ```data.txt```, which is a hexdump of a file that has been repeatedly compressed. For this level it may be useful to create a directory under ```/tmp``` in which you can work. Use ```mkdir``` with a hard to guess directory name. Or better, use the command ```mktemp -d```. Then copy the datafile using ```cp```, and rename it using ```mv```

- Password found in the previous level: GROozWPO8QyN0mGrjUkID0WCYkZiQxrN

## Solution

- As the challenge suggests, I first create a directory with a randomly generated name using ```mktemp -d```. It returns the following path:
```/tmp/tmp.9O0mlDEvXZ```. I then use ```cp``` to copy the file into the temporary directory and ```cd``` to enter it. Running ```ls -la``` confirms that ```data.txt``` is there.
```bash
bandit12@bandit:~$ cp data.txt /tmp/tmp.9O0mlDEvXZ
bandit12@bandit:~$ cd /tmp/tmp.9O0mlDEvXZ
bandit12@bandit:/tmp/tmp.9O0mlDEvXZ$ ls -la
total 4
drwx------   2 bandit12 bandit12   60 Aug 25 08:16 .
drwxrwx-wt 117 root     root     2940 Aug 25 08:21 ..
-rw-r-----   1 bandit12 bandit12 2641 Aug 25 08:21 data.txt
```
- The challenge states that the original file is a hexdump of repeatedly compressed data. I use ```xxd -r data.txt compressed_file``` to reverse the hexdump and reconstruct the compressed file.
- I rename the reconstructed file with a ```.gz``` extension using ```mv```, then decompress it with ```gzip```. The resulting file has this type:
```bash
bandit12@bandit:/tmp/tmp.9O0mlDEvXZ$ mv compressed_file arandomname.gz
bandit12@bandit:/tmp/tmp.9O0mlDEvXZ$ gzip -d arandomname.gz
bandit12@bandit:/tmp/tmp.9O0mlDEvXZ$ file arandomname
arandomname: bzip2 compressed data, block size = 900k
```
- The file is still compressed, this time using bzip2. I repeat the process with ```bzip2```:
```bash
bandit12@bandit:/tmp/tmp.9O0mlDEvXZ$ mv arandomname starwalker.bz2
bandit12@bandit:/tmp/tmp.9O0mlDEvXZ$ bzip2 -d starwalker.bz2
bandit12@bandit:/tmp/tmp.9O0mlDEvXZ$ file starwalker
starwalker: gzip compressed data, was "data4.bin", last modified: Wed Jun 24 14:58:46 2026, max compression, from Unix, original size modulo 2^32 20480
```
- I repeat the same process for the next gzip-compressed file:
```bash
bandit12@bandit:/tmp/tmp.9O0mlDEvXZ$ mv starwalker calamitas.gz
bandit12@bandit:/tmp/tmp.9O0mlDEvXZ$ gzip -d calamitas.gz
bandit12@bandit:/tmp/tmp.9O0mlDEvXZ$ file calamitas
calamitas: POSIX tar archive (GNU)
```
- The output shows that the file is now a ```tar archive```. I extract it with ```tar```. I rename the file with a ```.tar``` extension first to keep the filenames clear.
- I use ```tar -xvf``` so the names of the extracted files appear in the terminal.
```bash
bandit12@bandit:/tmp/tmp.9O0mlDEvXZ$ mv calamitas supremecalamitas.tar
bandit12@bandit:/tmp/tmp.9O0mlDEvXZ$ tar -xvf supremecalamitas.tar
data5.bin
```

## Repeat the process

- If the file type is ```bzip2 compressed data```, use ```bzip2```
- If the file type is```gzip compressed data```, use ```gzip```
- If the file type is ```POSIX tar archive (GNU)```, I use ```tar -xvf``` to extract it and display the extracted filename.
```bash
bandit12@bandit:/tmp/tmp.9O0mlDEvXZ$ file data5.bin
data5.bin: POSIX tar archive (GNU)
bandit12@bandit:/tmp/tmp.9O0mlDEvXZ$ mv data5.bin data36.tar
bandit12@bandit:/tmp/tmp.9O0mlDEvXZ$ tar -xvf data36.tar
data6.bin
bandit12@bandit:/tmp/tmp.9O0mlDEvXZ$ file data6.bin
data6.bin: bzip2 compressed data, block size = 900k
bandit12@bandit:/tmp/tmp.9O0mlDEvXZ$ mv data6.bin data_cai.bz2
bandit12@bandit:/tmp/tmp.9O0mlDEvXZ$ bzip2 -d data_cai.bz2
bandit12@bandit:/tmp/tmp.9O0mlDEvXZ$ file data_cai
data_cai: POSIX tar archive (GNU)
bandit12@bandit:/tmp/tmp.9O0mlDEvXZ$ mv data_cai bluearchieve.tar
bandit12@bandit:/tmp/tmp.9O0mlDEvXZ$ tar -xvf bluearchieve.tar
data8.bin
bandit12@bandit:/tmp/tmp.9O0mlDEvXZ$ file data8.bin
data8.bin: gzip compressed data, was "data9.bin", last modified: Wed Jun 24 14:58:46 2026, max compression, from Unix, original size modulo 2^32 49
bandit12@bandit:/tmp/tmp.9O0mlDEvXZ$ mv data8.bin gzipcompressed.gz
bandit12@bandit:/tmp/tmp.9O0mlDEvXZ$ gzip -d gzipcompressed.gz
bandit12@bandit:/tmp/tmp.9O0mlDEvXZ$ file gzipcompressed
gzipcompressed: ASCII text
```
- Eventually, the file type is reported as ASCII text. I read the file to retrieve the password.
- Output
```bash
bandit12@bandit:/tmp/tmp.9O0mlDEvXZ$ cat gzipcompressed
The password is qQYQiHOBPR8zR61qxYqX45quvihF2uzk
```

## IMPORTANT NOTE (I guess)

- After doing some research, I found out that renaming a file with a ```.tar``` extension is not required for ```tar``` to extract it. I’ll leave the rename step in this writeup anyway.

## Password

```qQYQiHOBPR8zR61qxYqX45quvihF2uzk```

# Level 13 - 14

## Goal

#### Find the password for the next level stored in ```/etc/bandit_pass/bandit14``` and can only be read by user ```bandit14```. For this level, you don’t get the next password, but you get a private ```SSH key``` that can be used to log into the next level. Look at the commands that logged you into previous bandit levels, and find out how to use the key for this level.

#### The challenge also provides a hint:

```A hint file can be found in the home directory and make sure to read the error messages as they are informative.```
- Password found in the previous level: qQYQiHOBPR8zR61qxYqX45quvihF2uzk

## Solution

- As the hint suggests, I first view the ```HINT``` file in the home directory.
```bash
bandit13@bandit:~$ ls -la
total 28
drwxr-xr-x   2 root     root     4096 Jun 24 14:59 .
drwxr-xr-x 150 root     root     4096 Jun 24 15:02 ..
-rw-r--r--   1 root     root      220 Feb 13  2026 .bash_logout
-rw-r--r--   1 root     root     3851 Jun 24 14:50 .bashrc
-rw-r--r--   1 root     root      807 Feb 13  2026 .profile
-rw-r-----   1 bandit14 bandit13  467 Jun 24 14:59 HINT
-rw-r-----   1 bandit14 bandit13 2602 Jun 24 14:59 sshkey.private
bandit13@bandit:~$ cat HINT
If you have trouble with this level, note the following:

1) As for all other levels, this level has a website with information:
   https://overthewire.org/wargames/bandit/bandit14.html
2) No, the level is not broken. To verify, see:
   https://status.overthewire.org/
3) The current version of OverTheWire prevents logging in from one
   level to another via localhost. Log out, and see 1)
4) If you get errors, read the error message on your screen.
   We mean it!
```
- Then, I use ```file``` to identify the type of ```sshkey.private```.
```bash
bandit13@bandit:~$ file sshkey.private
sshkey.private: OpenSSH private key
```
- The challenge states that the password is stored in ```/etc/bandit_pass/bandit14``` and can only be read by ```bandit14```. The ```sshkey.private``` file is a private SSH key that I can use to log in as that user.
- I use ```scp``` to copy the ```sshkey.private``` file to my local machine. When prompted, I enter the password for ```bandit13```: ```qQYQiHOBPR8zR61qxYqX45quvihF2uzk```
```bash
itzfishyy@LAPTOP-0V9Q38R1:~$ scp -P 2220 bandit13@bandit.labs.overthewire.org:/home/bandit13/sshkey.private .
                         _                     _ _ _
                        | |__   __ _ _ __   __| (_) |_
                        | '_ \ / _` | '_ \ / _` | | __|
                        | |_) | (_| | | | | (_| | | |_
                        |_.__/ \__,_|_| |_|\__,_|_|\__|


                      This is an OverTheWire game server.
            More information on http://www.overthewire.org/wargames

backend: gibson-0
bandit13@bandit.labs.overthewire.org's password:
sshkey.private                                                              100% 2602     4.8KB/s   00:00
```
- After copying the file, I use it to log in as ```bandit14```. I then follow the hint and read ```/etc/bandit_pass/bandit14``` to retrieve the password.
```bash
itzfishyy@LAPTOP-0V9Q38R1:~$ ssh bandit14@bandit.labs.overthewire.org -p 2220 -i sshkey.private
```
```bash
bandit14@bandit:~$ cat /etc/bandit_pass/bandit14
aaWecNkG4FhxJQxz07uiwzVP6bJiYS65
```

## Password

```aaWecNkG4FhxJQxz07uiwzVP6bJiYS65```

# Level 14 - 15

## Goal

#### Find password for the next level retrieved by submitting the password of the current level to port 30000 on localhost.

- Password found in the previous level: aaWecNkG4FhxJQxz07uiwzVP6bJiYS65

## Solution

- The challenge specifies that I should connect to ```localhost``` on port ```30000```.
```bash
bandit14@bandit:~$ nc localhost 30000

```
- I submit the password from the previous level:
```bash
bandit14@bandit:~$ nc localhost 30000
aaWecNkG4FhxJQxz07uiwzVP6bJiYS65
Correct!
pbLYuZtTg4MgaqfJx8jbA9gKKGqM68A7
```

## Password

```pbLYuZtTg4MgaqfJx8jbA9gKKGqM68A7```

# Level 15 - 16

## Goal

#### The password for the next level can be retrieved by submitting the password of the current level to port 30001 on localhost using SSL/TLS encryption.

#### Helpful note: Getting “DONE”, “RENEGOTIATING” or “KEYUPDATE”? Read the “CONNECTED COMMANDS” section in the manpage.

- Password found in the previous level: pbLYuZtTg4MgaqfJx8jbA9gKKGqM68A7

## Solution

- This challenge is similar to Level 14–15: I need to submit the current password to port ```30001``` on ```localhost```. I first try using ```nc```, as I did in the previous level.
- However, ```nc``` does not establish the required SSL/TLS connection here, so I try again with ```ncat``` instead.
```bash
bandit15@bandit:~$ nc localhost 30001
pbLYuZtTg4MgaqfJx8jbA9gKKGqM68A7
bandit15@bandit:~$ ncat --ssl localhost 30001
pbLYuZtTg4MgaqfJx8jbA9gKKGqM68A7
Correct!
kS0Hf0u5HiXFwKMKFqXvPdOTNGGa0X8V
```

## Password

```kS0Hf0u5HiXFwKMKFqXvPdOTNGGa0X8V```

# Level 16 - 17

## Goal

#### The credentials for the next level can be retrieved by submitting the password of the current level to a port on localhost in the range 31000 to 32000. First find out which of these ports have a server listening on them. Then find out which of those speak SSL/TLS and which don’t. There is only 1 server that will give the next credentials, the others will simply send back to you whatever you send to it.

> Helpful note: Getting “DONE”, “RENEGOTIATING” or “KEYUPDATE”? Read the “CONNECTED COMMANDS” section in the manpage.

- Password found in the previous level: kS0Hf0u5HiXFwKMKFqXvPdOTNGGa0X8V

## Solution

- The main difference between this level and Levels 14–16 is that I need to submit the current password to multiple ports instead of just one.
- First, I check which ports have a server listening on them. I also create a temporary directory to store any files generated during this level.
```bash
bandit16@bandit:~$ mktemp -d
/tmp/tmp.I8NKsyPY3H
bandit16@bandit:~$ cd /tmp/tmp.I8NKsyPY3H
bandit16@bandit:/tmp/tmp.I8NKsyPY3H$
```
- To enumerate services in the port range 31000–32000, I use ```nmap``` with the ```-sV``` option.
```bash
bandit16@bandit:/tmp/tmp.I8NKsyPY3H$ nmap -p 31000-32000 -sV localhost
Starting Nmap 7.98 ( https://nmap.org ) at 2026-11-06 04:02 +0000
Nmap scan report for localhost (127.0.0.1)
Host is up (0.00013s latency).
Other addresses for localhost (not scanned): ::1
Not shown: 996 closed tcp ports (conn-refused)
PORT      STATE SERVICE     VERSION
31046/tcp open  echo
31518/tcp open  ssl/echo
31691/tcp open  echo
31790/tcp open  ssl/unknown
31960/tcp open  echo
```
- Two ports use SSL, but one of their services is still listed as ```unknown```. I try submitting the current password to both ports.
```bash
bandit16@bandit:/tmp/tmp.I8NKsyPY3H$ ncat --ssl localhost 31518
kS0Hf0u5HiXFwKMKFqXvPdOTNGGa0X8V
kS0Hf0u5HiXFwKMKFqXvPdOTNGGa0X8V
```
- Port 31518 runs an ```ssl/echo``` service, which simply returns the input. I then try port 31790, which returns a private SSH key.
```bash
bandit16@bandit:/tmp/tmp.I8NKsyPY3H$ ncat --ssl localhost 31790
kS0Hf0u5HiXFwKMKFqXvPdOTNGGa0X8V
Correct!
-----BEGIN OPENSSH PRIVATE KEY-----
[REDACTED]
-----END OPENSSH PRIVATE KEY-----
```
- Since this level provides an ```OPENSSH PRIVATE KEY``` instead of a password, I save it to a file and change its permissions with ```chmod``` so I can use it to log in to the next level.
```bash
bandit16@bandit:/tmp/tmp.I8NKsyPY3H$ echo kS0Hf0u5HiXFwKMKFqXvPdOTNGGa0X8V | ncat --ssl localhost 31790 | sed -n '/-----BEGIN OPENSSH PRIVATE KEY-----/,/-----END OPENSSH PRIVATE KEY-----/p' > opensshkey.private
bandit16@bandit:/tmp/tmp.I8NKsyPY3H$ ls
opensshkey.private
bandit16@bandit:/tmp/tmp.I8NKsyPY3H$ chmod 600 opensshkey.private
```
- I then exit the Bandit 16 session, copy the key, and paste it into a local file using ```nano``` so I can use it to log in to the next level.

## Password

```opensshkey.private```
