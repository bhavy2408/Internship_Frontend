import './App.css';
import Student from './components/StudentCard'
import ProductCard from './components/ProductCard'
import EmployeeCard from './components/EmployeeCard'
function App() {

  return (
    <main className="app-shell">
      <section className="management-section student-section">
        <div className="section-heading">
          <span className="section-icon">🎓</span>
          <div>
            <p className="section-kicker">Academics</p>
            <h1>Student Management</h1>
          </div>
        </div>
        <div className="card-grid">
          <Student name="Bhavy" age={19} course="B.sc IT" city="Surat" />
          <Student name="Rishabh" age={20} course="B.sc CS" city="Mumbai" />
          <Student name="Sneha" age={18} course="B.sc Math" city="Delhi" />
          <Student name="Arjun" age={21} course="B.sc Physics" city="Chennai" />
        </div>
      </section>

      <section className="management-section product-section">
        <div className="section-heading">
          <span className="section-icon">🛍️</span>
          <div>
            <p className="section-kicker">Store</p>
            <h1>Product Management</h1>
          </div>
        </div>
        <div className="card-grid">
          <ProductCard name="Laptop" price={55000} category="Electronics" available={true} />
          <ProductCard name="Mobile" price={25000} category="Electronics" available={true} />
          <ProductCard name="Headphones" price={1500} category="Accessories" available={false} />
          <ProductCard name="Keyboard" price={2000} category="Accessories" available={true} />
          <ProductCard name="Mouse" price={800} category="Computer Accessories" available={false} />
        </div>
      </section>

      <section className="management-section employee-section">
        <div className="section-heading">
          <span className="section-icon">💼</span>
          <div>
            <p className="section-kicker">Team</p>
            <h1>Employee Management</h1>
          </div>
        </div>
        <div className="card-grid">
          <EmployeeCard name="Bhavy" id={101} salary={30000} department="IT" />
          <EmployeeCard name="Meet" id={102} salary={35000} department="HR" />
          <EmployeeCard name="Harsh" id={103} salary={40000} department="Finance" />
          <EmployeeCard name="Om" id={104} salary={45000} department="Marketing" />
        </div>
      </section>
    </main>
  );
}

export default App;
