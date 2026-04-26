---
title: "CMSpit Walkthrough"
language: "en"
---

            Creator: Stuxnet
            url: [https://tryhackme.com/room/cmspit](https://tryhackme.com/room/cmspit)
            Prerequisite:
            
                Basic knowledge of Linux Terminal
                Basic knowledge of Burpsuite
                Basic knowledge of Metasploit
                Basic knowledge of Linux Privilege Escalation

            > All exploit is run and tested on Kali Linux

        <!--Recon-->
        ### Reconnaissance
        
            Run Nmap scan to find possible entries point
            ![Nmap Scan](/blog/thm-cmspit-Nmap-Scan.png)
            Found port 22 and 80

            Checking the website
            ![Login Page](/blog/thm-cmspit-Login-Page.png)
            It is login page with Cockpit name on it. 
            Since the title of the room is called CMSpit 
            maybe this is a CMS (Content Management System). 
            With quick google we can confirm yes this is a Cockpit CMS Login Page
            
            Lets see what this page is about, use View Page Source on your browser

                    While searching for version number, I found these 3
                    - link href="/assets/app/css/style.css?ver=0.11.1"
                    - script src="/storage/tmp/7a812eebe1eda3162d79b4109b4787d4.js?ver=0.11.1"
                    - /storage/tmp/4cc5a0d2487ec7f4c75b0cc9115bf601.js?ver=0.11.1

                    Found out how login system worked
                    form class="uk-form" method="post" action="/auth/check" onsubmit="{ submit }"
                    This part basically mean once we complete our login process 
                    (We type in username and password) the info will go to /auth/check, maybe for 
                    checking the credential of our login

                    Since we know we have /auth directory which sounds very important, 
                    lets search what we have for /auth
                    - class="uk-button uk-button-link uk-link-muted" href="/auth/forgotpassword"
                    - Another App.request('/auth/check',

        ### Exploiting
        
            With quick googling I found there are a vulnerabilities in Cockpit CMS version 0.11.1,  
            CVE-2020-35846 and CVE-2020-35847 where you can enumerate username and 
            reset this found username's password. 

        ### Summary
        
            CMSpit technically cover 3 CVE:
            
                CVE-2020-35846
                CVE-2020-35847
                CVE-2021-22204

