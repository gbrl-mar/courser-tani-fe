import { CourseCard } from './CourseCard';
import { COURSES } from '../constants/mockData';

export const FeaturedCourses = () => {
  return (
    <section className="container">
      <h2 className="section-title">A broad selection of courses</h2>
      <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem', maxWidth: '800px' }}>
        Choose from over 210,000 online video courses with new additions published every month.
      </p>
      <div className="scroll-container">
        {COURSES.map(course => (
          <CourseCard key={course.id} course={course} />
        ))}
      </div>
    </section>
  );
};
