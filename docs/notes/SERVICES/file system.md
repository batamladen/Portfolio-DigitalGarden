---
id: linux-filesystem
title: DNS
sidebar_position: 1
---

# DNS

## What is DNS

DNS (Domain Name System) plays a crucial role in how the internet functions. DNS allows us to search for domain names like `www.facebook.com` and reach the web servers that the hosting provider has assigned an IP address to.

With DNS, we do not have to remember all the IP addresses for our favorite sites. It is much easier to remember names, which is why DNS is so important.

:::info Definition
DNS is a system for resolving computer names into IP addresses, and it does not have a central database.
:::

It is like a big phone book where the information is distributed across thousands of name servers globally.

---

## Types of DNS

There are several types of DNS servers used worldwide:

- DNS root server
- Authoritative name server
- Non-authoritative name server
- Caching server
- Forwarding server
- Resolver

| Server Type | Description |
|---|---|
| DNS Root Server | The root servers of DNS are responsible for top-level domains (TLDs) such as `.com`, `.net`, etc. |
| Authoritative Nameserver | Holds authority for a specific DNS zone and provides official answers. |
| Non-authoritative Nameserver | Collects DNS information using recursive or iterative queries. |
| Caching DNS Server | Stores cached DNS information temporarily. |
| Forwarding Server | Forwards DNS queries to another DNS server. |
| Resolver | Performs local name resolution on the computer or router. |

DNS does not only store IP addresses connected to domain names, but can also hold information such as:
- Mail servers for a domain
- Hostnames
- Verification records
- SPF/DMARC configurations

![DNS Diagram] (slika)

DNS is mainly unencrypted. Devices on the local WLAN and internet providers can therefore intercept and spy on DNS queries.

Because of this privacy risk, several encrypted DNS solutions exist:
- DNS over TLS (DoT)
- DNS over HTTPS (DoH)
- DNSCrypt
<br />


---

## Records of a DNS Setting

| DNS Record | Description |
|---|---|
| A | Returns an IPv4 address of the requested domain. |
| AAAA | Returns an IPv6 address of the requested domain. |
| MX | Returns responsible mail servers. |
| NS | Returns the DNS servers (nameservers) of the domain. |
| TXT | Stores various text-based information such as SPF, DMARC, SSL validation, etc. |
| CNAME | Creates an alias for another domain. |
| PTR | Reverse lookup record that converts IP addresses into domain names. |
| SOA | Provides information about the DNS zone and administrative contact. |



## Get Information for DNS Zone

### dig SOA query

```bash
dig soa www.inlanefreight.com
```

---
## Default Config

### All DNS servers work with three different types of configuration files:
- Local DNS configuration files
- Zone files
- Reverse name resolution files

### View local DNS configuration on a bind9 server
```bash
cat /etc/bind/named.conf.local
cat /etc/bind/db.domain.com
```

### Reverse name resolution zone file
```bash
cat /etc/bind/db.10.129.14
```

<br />
<br />




# Dangerous Settings
Option	Description
allow-query	Defines which hosts can send requests to the DNS server.
allow-recursion	Defines which hosts can send recursive requests.
allow-transfer	Defines which hosts can receive zone transfers.
zone-statistics	Collects statistical data about zones.


# Footprinting

Footprinting DNS servers is performed through different DNS requests.

First, the DNS server can be queried to determine which other name servers are known. We do this using the NS record and specify the DNS server using the @ character.

Different DNS servers may be configured differently and may provide additional information.
<br />

### dig NS query
```dig ns inlanefreight.htb @10.129.14.128```

### dig version query
```dig CH TXT version.bind @10.129.120.85```

### View all available records
```dig any inlanefreight.htb @10.129.14.128```

<br />

:::warning Note
We can use the ANY option to view all available records.
Not all entries from the zone will necessarily be shown.
:::
<br/>


### DIG - AXFR Zone Transfer
```dig axfr inlanefreight.htb @10.129.14.128```

### DIG - AXFR Zone Transfer - Internal
```dig axfr internal.inlanefreight.htb @10.129.14.128```

The individual A records with hostnames can also be discovered using brute-force attacks.

To do this, we need a list of possible hostnames. Lists such as these are available from SecLists.

Example:


### Bash Script for Subdomain Brute Forcing
```bash
for sub in $(cat /opt/useful/SecLists/Discovery/DNS/subdomains-top1million-110000.txt); do
    dig $sub.inlanefreight.htb @10.129.14.128 \
    | grep -v ';\|SOA' \
    | sed -r '/^\s*$/d' \
    | grep $sub \
    | tee -a subdomains.txt
done
```

Many different tools can be used for DNS enumeration. One popular example is [dnsenum](https://github.com/fwaeytens/dnsenum).

## DNSenum Usage
```
dnsenum --dnsserver 10.129.14.128 \
--enum -p 0 -s 0 \
-o subdomains.txt \
-f /opt/useful/SecLists/Discovery/DNS/subdomains-top1million-110000.txt \
inlanefreight.htb
```

:::warning Note
For host brute forcing we can use:
/home/kali/Downloads/SecList/Discovery/DNS/fience-host.txt
:::