# Business rules

## Privacy

- No private data anywhere: code, tests, fixtures, docs, commit messages, tickets, logs or the admin interface. This covers users' bookmarked URLs and domains (harmless looking ones too), emails, IP addresses, hostnames, credentials and production query output.
- When reporting on user data, count and categorise instead of listing.
- The admin interface gets no listing or insight beyond what was asked: an instance can have several users, and an accidental exposure (shared screen, copied report, shipped logs) is the threat. If insight is needed, aggregate it or apply a minimum group size.
