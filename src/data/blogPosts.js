// TODO(abhishek): write real posts before enabling (set published: true)
export const blogPosts = [
  {
    slug: 'java-dsa-tips',
    published: false,
    author: 'ADMIN',
    date: 'NOV 18, 2026',
    readTime: '6 min read',
    category: 'Java & DSA',
    title: 'Mastering Java & DSA: Patterns That Actually Show Up in Interviews',
    excerpt:
      'From sliding windows and monotonic stacks to clean Java Collections usage—how I structure daily problem solving for speed and clarity.',
    content: [
      'Most coding interview problems are variations of roughly 12–15 core algorithmic patterns. Instead of memorizing 500 isolated solutions, recognizing the underlying pattern—Sliding Window, Two Pointers, Binary Search on Answer, or Monotonic Stack—lets you derive solutions under pressure.',
      'In Java, choosing the right data structure from the Collections Framework (ArrayDeque over Stack, HashMap with getOrDefault, PriorityQueue with custom comparators) eliminates boilerplate and prevents subtle bugs.',
    ],
    codeTitle: 'SlidingWindowTemplate.java',
    codeBlock: `public int longestSubarray(int[] nums, int k) {
    int left = 0, sum = 0, best = 0;
    for (int right = 0; right < nums.length; right++) {
        sum += nums[right];
        while (sum > k) {
            sum -= nums[left++];
        }
        best = Math.max(best, right - left + 1);
    }
    return best;
}`,
  },
  {
    slug: 'spring-boot-rest-apis',
    published: false,
    author: 'ADMIN',
    date: 'NOV 04, 2026',
    readTime: '8 min read',
    category: 'Backend',
    title: 'Designing Production REST APIs with Spring Boot & Normalized MySQL',
    excerpt:
      'Practical lessons on DTO validation, global exception handling, pagination, and N+1 query prevention in real-world Spring Boot services.',
    content: [
      'Never expose JPA entities directly from your REST controllers. Using explicit Request and Response DTOs keeps your API contract stable even when your MySQL schema evolves.',
      'Pairing @Valid bean validation with a @RestControllerAdvice global exception handler ensures every client receives consistent, machine-readable error payloads.',
    ],
    codeTitle: 'GlobalExceptionHandler.java',
    codeBlock: `@RestControllerAdvice
public class GlobalExceptionHandler {
    @ExceptionHandler(ResourceNotFoundException.class)
    public ResponseEntity<ApiError> handleNotFound(ResourceNotFoundException ex) {
        return ResponseEntity.status(HttpStatus.NOT_FOUND)
            .body(new ApiError("NOT_FOUND", ex.getMessage(), Instant.now()));
    }
}`,
  },
  {
    slug: 'react-project-structure',
    published: false,
    author: 'ADMIN',
    date: 'OCT 21, 2026',
    readTime: '5 min read',
    category: 'Frontend',
    title: 'Scalable React Project Structure for Fast-Moving Full-Stack Teams',
    excerpt:
      'How to organize pages, reusable components, centralized data modules, and Framer Motion transitions without turning your codebase into spaghetti.',
    content: [
      'A clean React architecture separates layout shells, reusable UI primitives, route-level pages, and domain data. When every page pulls from structured data modules, adding a new project or service takes seconds.',
      'Using React Router lazy-loaded routes with Suspense keeps your initial bundle lean while giving users instant transitions between pages.',
    ],
    codeTitle: 'AppRoutes.jsx',
    codeBlock: `const ProjectsPage = lazy(() => import('./pages/PortfolioPage'));

<Suspense fallback={<PageSkeleton />}>
  <Routes>
    <Route element={<Layout />}>
      <Route path="/projects" element={<ProjectsPage />} />
    </Route>
  </Routes>
</Suspense>`,
  },
];
