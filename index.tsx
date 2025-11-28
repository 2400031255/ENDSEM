import { GetStaticProps } from 'next'
import Head from 'next/head'

interface Faculty {
  name: string
  designation: string
  email: string
  phone: string
}

interface Department {
  name: string
  description: string
  hod: string
  faculty: Faculty[]
  contact: {
    email: string
    phone: string
    office: string
  }
}

interface Props {
  department: Department
}

export default function DepartmentPage({ department }: Props) {
  return (
    <>
      <Head>
        <title>{department.name} - KL University</title>
        <meta name="description" content={department.description} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <div className="container">
        <header className="header">
          <h1>KL University</h1>
          <h2>{department.name}</h2>
        </header>

        <main className="main">
          <section className="dept-info">
            <h3>About Department</h3>
            <p>{department.description}</p>
            <p><strong>Head of Department:</strong> {department.hod}</p>
          </section>

          <section className="faculty-section">
            <h3>Faculty Members</h3>
            <div className="faculty-grid">
              {department.faculty.map((faculty, index) => (
                <div key={index} className="faculty-card">
                  <h4>{faculty.name}</h4>
                  <p className="designation">{faculty.designation}</p>
                  <div className="contact-info">
                    <p>📧 {faculty.email}</p>
                    <p>📞 {faculty.phone}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="contact-section">
            <h3>Department Contact</h3>
            <div className="contact-card">
              <p><strong>Email:</strong> {department.contact.email}</p>
              <p><strong>Phone:</strong> {department.contact.phone}</p>
              <p><strong>Office:</strong> {department.contact.office}</p>
            </div>
          </section>
        </main>
      </div>

      <style jsx>{`
        .container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 20px;
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
        }

        .header {
          text-align: center;
          margin-bottom: 40px;
          padding: 20px;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          border-radius: 10px;
        }

        .header h1 {
          margin: 0 0 10px 0;
          font-size: 2.5rem;
        }

        .header h2 {
          margin: 0;
          font-size: 1.8rem;
          font-weight: 300;
        }

        .main {
          display: flex;
          flex-direction: column;
          gap: 30px;
        }

        .dept-info {
          background: #f8f9fa;
          padding: 25px;
          border-radius: 8px;
          border-left: 4px solid #667eea;
        }

        .faculty-section h3,
        .contact-section h3,
        .dept-info h3 {
          color: #333;
          margin-bottom: 20px;
          font-size: 1.5rem;
        }

        .faculty-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 20px;
        }

        .faculty-card {
          background: white;
          padding: 20px;
          border-radius: 8px;
          box-shadow: 0 2px 10px rgba(0,0,0,0.1);
          transition: transform 0.2s;
        }

        .faculty-card:hover {
          transform: translateY(-2px);
        }

        .faculty-card h4 {
          margin: 0 0 8px 0;
          color: #333;
          font-size: 1.2rem;
        }

        .designation {
          color: #666;
          font-style: italic;
          margin-bottom: 15px;
        }

        .contact-info p {
          margin: 5px 0;
          font-size: 0.9rem;
        }

        .contact-card {
          background: white;
          padding: 25px;
          border-radius: 8px;
          box-shadow: 0 2px 10px rgba(0,0,0,0.1);
        }

        .contact-card p {
          margin: 10px 0;
          font-size: 1rem;
        }

        @media (max-width: 768px) {
          .container {
            padding: 15px;
          }

          .header h1 {
            font-size: 2rem;
          }

          .header h2 {
            font-size: 1.4rem;
          }

          .faculty-grid {
            grid-template-columns: 1fr;
          }

          .dept-info,
          .contact-card {
            padding: 20px;
          }
        }

        @media (max-width: 480px) {
          .header h1 {
            font-size: 1.8rem;
          }

          .header h2 {
            font-size: 1.2rem;
          }

          .faculty-card {
            padding: 15px;
          }
        }
      `}</style>
    </>
  )
}

export const getStaticProps: GetStaticProps = async () => {
  const department: Department = {
    name: "Computer Science & Engineering",
    description: "The Department of Computer Science & Engineering at KL University is committed to excellence in education, research, and innovation. We offer comprehensive programs that prepare students for successful careers in technology and research.",
    hod: "Dr. Rajesh Kumar",
    faculty: [
      {
        name: "Dr. Priya Sharma",
        designation: "Professor",
        email: "priya.sharma@kluniversity.in",
        phone: "+91-9876543210"
      },
      {
        name: "Dr. Amit Patel",
        designation: "Associate Professor",
        email: "amit.patel@kluniversity.in",
        phone: "+91-9876543211"
      },
      {
        name: "Ms. Sneha Reddy",
        designation: "Assistant Professor",
        email: "sneha.reddy@kluniversity.in",
        phone: "+91-9876543212"
      },
      {
        name: "Dr. Vikram Singh",
        designation: "Professor",
        email: "vikram.singh@kluniversity.in",
        phone: "+91-9876543213"
      }
    ],
    contact: {
      email: "cse@kluniversity.in",
      phone: "+91-863-2344700",
      office: "Academic Block - A, 3rd Floor, Room 301"
    }
  }

  return {
    props: {
      department
    }
  }
}