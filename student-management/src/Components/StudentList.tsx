import type {Student} from '../Types/Student'
import StudentCard from './StudentCard'
interface StudentListProps {
    student :Student[];
    onDelete : (id : number) => void
    onEdit : (Student : Student) => void
    editingStudentId : number | null
}
function StudentList ({student , onDelete , onEdit, editingStudentId}:StudentListProps) { return (
    <section>
        <div className="mb-5 flex items-center justify-between">
            <h1 className="text-2xl font-bold text-slate-900">Student List</h1>
            <span className="count-badge">{student.length}</span>
        </div>
        {
            student.length == 0 ? (<div className="empty-state">No Student Found</div>) :(
                <div className="student-grid">
                    {student.map((student)=> (
                        <StudentCard
                            key={student.id}
                            student={student}
                            onDelete={onDelete}
                            onEdit={onEdit}
                            isEditing={editingStudentId == student.id}  
                        />
                    ))}
                </div>
            )
        }
    </section>
  )
}

export default StudentList
