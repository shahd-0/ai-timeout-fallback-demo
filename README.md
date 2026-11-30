# When the Model Is Down: Timeout and Fallback

Any software system is prone to failure, especially when the data it needs to display depends on a service that might become unavailable or respond too slowly.

Besides AI models, this can easily happen in a weather application where the weather API is unavailable, or in an e-commerce application where a service takes too long to fetch the required data.

In these situations, instead of having the end user wait for a slow response, a better and cleaner approach is to implement a fallback mechanism that provides an alternative response or functionality.

A few real-world examples include:

- **E-commerce:** Display popular products when the search service is unavailable.
- **Weather applications:** Display the last cached weather forecast when the weather API fails.
- **Offline applications:** Provide access to offline features when the internet connection is lost.
- **Video streaming:** Reduce video quality to adapt to the user's weak internet connection.

The common principle in these examples is **graceful degradation**, where an application loses some functionality while its essential features remain available.

## How Does It Work?

In JavaScript, this mechanism can be implemented using asynchronous programming, more precisely through Promises and `Promise.race()`.

`Promise.race()` takes a set of promises and returns a new promise that resolves as soon as the first promise resolves, whether through fulfillment or rejection.

By racing a service request against a timeout promise, the two possible scenarios are:

- If the service responds before the timeout, its response is returned to the user.
- If the timeout expires first, the returned promise is rejected, triggering a fallback through error handling.

A fallback can also be triggered if the service request itself fails before the timeout expires.

### Timeout

A timeout defines the maximum duration an application is willing to wait for a particular operation to complete. Using `setTimeout()`, we can schedule the rejection of a promise once that duration has expired.

### Fallback

A fallback defines the alternative behavior when the primary operation fails or exceeds its timeout. This could mean, for instance, executing a simpler algorithm, or providing alternative functionality.

Together, these mechanisms improve system responsiveness, availability, and user satisfaction.

## References

- [Node.js — Timers Documentation](https://nodejs.org/api/timers.html)
- [AWS Well-Architected Framework — Graceful Degradation](https://docs.aws.amazon.com/wellarchitected/latest/framework/rel05-bp01.html)
- [MDN — Promise.race()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/race)# When the Model Is Down: Timeout and Fallback



- [Node.js — Timers Documentation](https://nodejs.org/api/timers.html)
- [AWS Well-Architected Framework — Graceful Degradation](https://docs.aws.amazon.com/wellarchitected/latest/framework/rel05-bp01.html)
- [MDN — Promise.race()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/race)
