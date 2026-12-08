create table pull_requests (
    id INTEGER primary key,
    repo TEXT not null,
    title TEXT not null,
    author TEXT not null,
    state TEXT not null
);

select
    id,
    title
from pull_requests
where state = 'open';
