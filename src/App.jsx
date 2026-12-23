
import { useMemo, useState } from 'react';

import Header from './components/Header.jsx';
import SearchBar from './components/SearchBar.jsx';
import StudentList from './components/StudentList.jsx';

import { students as initialStudents } from './data/students.js';

import './App.css';

function App() {
  // Student data
  const [students] = useState(initialStudents);

  // Search input
  const [searchTerm, setSearchTerm] = useState('');

  // Calculate the number of unique specializations
  const specializationCount = useMemo(() => {
    return new Set(students.map((student) => student.course)).size;
  }, [students]);

  // Filter students based on name, course, or student ID
  const filteredStudents = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();

    if (!query) {
      return students;
    }

    return students.filter((student) => {
      const nameMatch = student.name.toLowerCase().includes(query);
      const courseMatch = student.course.toLowerCase().includes(query);
      const idMatch = student.id.toLowerCase().includes(query);

      return nameMatch || courseMatch || idMatch;
    });
  }, [students, searchTerm]);

  return (
    <div className="app" id="top">

      {/* ================= HEADER ================= */}
      <Header />

      <main className="main">

        {/* ================= HERO SECTION ================= */}
        <section className="hero">
          <p className="hero__eyebrow">
            <span aria-hidden="true">✦</span>
            YOUR STUDENT NETWORK
          </p>

          <h1 className="hero__title">
            Meet your people.
            <br />
            <span>Find your community.</span>
          </h1>

          <p className="hero__text">
            Discover fellow students, explore different specializations,
            and connect with people building their future.
          </p>
        </section>

        {/* ================= STATISTICS ================= */}
        <section className="stats-grid" aria-label="Directory statistics">

          {/* Total students */}
          <article className="stat-card">
            <div className="stat-card__icon" aria-hidden="true">
              <svg
                viewBox="0 0 24 24"
                width="25"
                height="25"
                fill="none"
              >
                <path
                  d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
                <circle
                  cx="9"
                  cy="7"
                  r="4"
                  stroke="currentColor"
                  strokeWidth="1.8"
                />
                <path
                  d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
              </svg>
            </div>

            <div className="stat-card__content">
              <span className="stat-card__number">
                {students.length}
              </span>
              <span className="stat-card__label">
                Total students
              </span>
            </div>
          </article>

          {/* Specializations */}
          <article className="stat-card">
            <div className="stat-card__icon stat-card__icon--teal" aria-hidden="true">
              <svg
                viewBox="0 0 24 24"
                width="25"
                height="25"
                fill="none"
              >
                <rect
                  x="3"
                  y="3"
                  width="7"
                  height="7"
                  rx="1.5"
                  stroke="currentColor"
                  strokeWidth="1.8"
                />
                <rect
                  x="14"
                  y="3"
                  width="7"
                  height="7"
                  rx="1.5"
                  stroke="currentColor"
                  strokeWidth="1.8"
                />
                <rect
                  x="3"
                  y="14"
                  width="7"
                  height="7"
                  rx="1.5"
                  stroke="currentColor"
                  strokeWidth="1.8"
                />
                <rect
                  x="14"
                  y="14"
                  width="7"
                  height="7"
                  rx="1.5"
                  stroke="currentColor"
                  strokeWidth="1.8"
                />
              </svg>
            </div>

            <div className="stat-card__content">
              <span className="stat-card__number">
                {specializationCount.toString().padStart(2, '0')}
              </span>
              <span className="stat-card__label">
                Specializations
              </span>
            </div>
          </article>

          {/* Current results */}
          <article className="stat-card">
            <div className="stat-card__icon stat-card__icon--purple" aria-hidden="true">
              <svg
                viewBox="0 0 24 24"
                width="25"
                height="25"
                fill="none"
              >
                <circle
                  cx="11"
                  cy="11"
                  r="7"
                  stroke="currentColor"
                  strokeWidth="1.8"
                />
                <path
                  d="m16 16 5 5"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
              </svg>
            </div>

            <div className="stat-card__content">
              <span className="stat-card__number">
                {filteredStudents.length}
              </span>
              <span className="stat-card__label">
                Matching students
              </span>
            </div>
          </article>

        </section>

        {/* ================= SEARCH ================= */}
        <SearchBar
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          resultCount={filteredStudents.length}
          totalCount={students.length}
        />

        {/* ================= STUDENT DIRECTORY ================= */}
        <section
          className="directory"
          id="directory"
          aria-label="Student directory"
        >

          <div className="directory-heading">
            <div>
              <h2 className="directory-heading__title">
                Explore students
              </h2>

              <p className="directory-heading__description">
                Get to know the people in your learning community.
              </p>
            </div>

            <span className="directory-heading__count">
              {filteredStudents.length} members
            </span>
          </div>

          <StudentList
            students={filteredStudents}
            query={searchTerm}
          />

        </section>

        {/* ================= ABOUT ================= */}
        <section className="about" id="about">

          <div className="about__icon" aria-hidden="true">
            <svg
              viewBox="0 0 24 24"
              width="25"
              height="25"
              fill="none"
            >
              <path
                d="M12 3 2.5 8 12 13l9.5-5L12 3Z"
                fill="currentColor"
                opacity="0.9"
              />
              <path
                d="M6 10.6V15c0 1.9 2.7 3.4 6 3.4s6-1.5 6-3.4v-4.4"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </svg>
          </div>

          <div>
            <h2>More than just a directory.</h2>

            <p>
              PeerSpace is a student directory built with React and Vite.
              It brings together reusable components, props, state management,
              dynamic rendering, and live search to create a simple way to
              discover your learning community.
            </p>
          </div>

        </section>

      </main>

      {/* ================= FOOTER ================= */}
      <footer className="footer">
        <p>
          © 2026 PeerSpace · Connect. Discover. Grow together.
        </p>
      </footer>

    </div>
  );
}

export default App;
