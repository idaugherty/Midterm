import "./Resume.css";

function Resume() {
  return (
    <div className="app">
      <div className="container">
        <div className="header">
          <h1>Bella Daugherty</h1>
          <p className="subtitle">
            Computer Science Student | Software Developer
          </p>
        </div>

        <div className="content">
          <div className="section dream-job">
            <h1>Dream Job</h1>
            <p>
              My ideal job would be a job that incorporates helping those in
              need by using my knowledge.
            </p>
            <p>
              I would like to serve underprivileged areas with adequate
              resources to help them advance in society.
            </p>
            <p>
              For example, find where sidewalks are needed, find ways to examine
              car crashes and prevent them.
            </p>
          </div>

          <div className="section">
            <h1>Contact Information</h1>
            <div className="contact-info">
              <ul>
                <li>Legal Name: Isabella A. Daugherty</li>
                <li>Preferred Name: Bella Daugherty</li>
                <li>Email: isabelladaugherty5@gmail.com</li>
                <li>Phone Number: 270-692-8220</li>
              </ul>
            </div>
          </div>

          <div className="section-divider"></div>

          <div className="section">
            <h1>Educational Background</h1>

            <div className="education-item">
              <h2>Murray State University, Murray, KY</h2>
              <h3>Bachelor's Degree of Science in Computer Science</h3>
              <ul>
                <li>Aug 2024 - Now</li>
                <li>Year: Junior</li>
                <li>Graduation Date: May 2027</li>
                <li>Credit Hours Completed: 95</li>
                <li>GPA: 3.87</li>
                <li>
                  Certificate: Completing Geographical Information Systems
                  Certificate
                </li>
                <li>
                  Masters Program: Applied and accepted to complete 4+1 Master's
                  Program in Information Systems with Emphasis in Business
                  Analytics (Graduation: May 2028)
                </li>
              </ul>

              <h3>Courses Completed</h3>
              <ul>
                <li>
                  Completed General Education Courses in high school through
                  AP/Dual Credit Courses
                </li>
                <li>
                  Completing 400-level courses in Programming Languages,
                  Software Construction, etc.
                </li>
              </ul>
            </div>

            <div className="education-item">
              <h2>Marion County High School, Lebanon, KY</h2>
              <h3>High School Diploma</h3>
              <ul>
                <li>2020-2024</li>
                <li>Graduated Summa Cum Laude</li>
              </ul>
            </div>
          </div>

          <div className="section-divider"></div>

          <div className="section">
            <h1>Job Experience</h1>

            <div className="job-item">
              <h2>TG Kentucky, Lebanon, KY — Software Engineering Intern</h2>
              <ul>
                <li>May 2025 - Aug 2025</li>
                <li>
                  Internationalized quality management application using C#,
                  JavaScript, and CSV translation files
                </li>
                <li>
                  Created a command-line RPA tool to download inventory and
                  order data using C# and Playwright
                </li>
                <li>
                  Developed an online file manager for 3D printing projects with
                  RBAC, version control, search, and tagging
                </li>
                <li>
                  Migrated the daily report email system to use Hangfire task
                  scheduler and online self-serve subscription
                </li>
              </ul>
            </div>

            <div className="job-item">
              <h2>Texas Roadhouse, Murray, KY — Server/To-Go Host Trainer</h2>
              <ul>
                <li>Aug 2024-Present</li>
                <li>
                  Train newly hired to-go hosts & count and balance the drawer
                </li>
              </ul>
            </div>

            <div className="job-item">
              <h2>Cedarwood Restaurant, Lebanon, KY — Waitress</h2>
              <ul>
                <li>Aug 2022 - Aug 2024</li>
                <li>Train new waitresses, hostesses, and dishwashers</li>
              </ul>
            </div>
          </div>

          <div className="section-divider"></div>

          <div className="section">
            <h1>Clubs & Activities</h1>
            <ul>
              <li>
                Vice President of Women in Computing - I assist the president in
                bringing people to our meetings and creating a positive
                environment.
              </li>
              <li>
                Computer Science and Information Systems Tutor- I assist the
                students in lower-level courses who need additional help.
              </li>
            </ul>
          </div>

          <a href="mailto:jowen22@murraystate.edu" className="button">
            Contact Me
          </a>
        </div>
      </div>
    </div>
  );
}

export default Resume;