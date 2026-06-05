# Stage 1

## Approach
- Fetch notifications from API
- Assign weights based on notification type
- Sort by weight and recency
- Select top 10 notifications

## Handling New Notifications
- Re-fetch periodically
- Recompute priorities
- Maintain top notifications efficiently

## Scalability Discussion
- Current approach: O(n log n) sorting
- Better approach: Max Heap / Priority Queue

## Time Complexity
- Fetch: O(n)
- Sort: O(n log n)
- Top 10 selection: O(10)

## Future Improvements
- Incremental updates
- Priority queue implementation
- Caching
