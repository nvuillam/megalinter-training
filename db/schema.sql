create table pull_requests (
    id INTEGER PRIMARY KEY,
    repo TEXT NOT NULL,
    title TEXT NOT NULL,
    author TEXT NOT NULL,
    state TEXT NOT NULL
);

select id, title FROM pull_requests WHERE state = 'open';
