select repo, avg(hours) as average_hours, MAX(hours) as worst
from waiting_times
WHERE day > current_date - 30
group by repo
order by 2 desc;

SELECT * from waiting_times where repo = 'octo/demo';
