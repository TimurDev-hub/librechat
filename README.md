## Database:
---
1. Create DB:
```sql
    CREATE DATABASE librechat;
```

2. Create table 'users':
```sql
    CREATE TABLE users
    (
        id SERIAL PRIMARY KEY,
        username VARCHAR(16) UNIQUE NOT NULL,
        password VARCHAR(128) NOT NULL
    );
```

3. Create table 'posts':
```sql
    CREATE TABLE posts
    (
        id SERIAL PRIMARY KEY,
        title VARCHAR(16) NOT NULL,
        content VARCHAR(128) NOT NULL,
        username VARCHAR(16) NOT NULL,
        time TIMESTAMPTZ DEFAULT NOW()
    );
```


## Boot:
---
```bash
    cd ./server
    php -S localhost:8080 -t ./public/
```


# Not finished yet!
---
