SELECT reviewer, count(*) AS reviews
FROM reviews r JOIN pull_requests p ON r.pull_id = p.id
where p.created_at > current_date - 90
GROUP BY reviewer
ORDER BY reviews DESC
limit 20;
