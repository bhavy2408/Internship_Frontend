import type {Student} from '../Types/Student'

interface StudentCardProps {
    student : Student
    onDelete : (id : number) => void
    onEdit : (Student : Student) => void
    isEditing : boolean
}
function StudentCard ({student , onDelete , onEdit, isEditing}:StudentCardProps) {
    
  return (
    <article className={`student-card ${isEditing ? 'editing-card' : ''}`}>
        {isEditing && <span className="editing-badge">Editing</span>}
        <h3 className="text-lg font-bold text-slate-900">{student.name}</h3>
        <div className="mt-3 space-y-1 text-sm text-slate-600">
            <p><span className="font-medium text-slate-700">Age:</span> {student.age}</p>
            <p className="break-all"><span className="font-medium text-slate-700">Email:</span> {student.email}</p>
            <p><span className="font-medium text-slate-700">Course:</span> {student.course}</p>
        </div>
        <div className="mt-5 flex gap-2">
            <button className="edit-button" onClick={()=>onEdit(student)}>Edit</button>
            <button className="delete-button" onClick={()=>onDelete(student.id)}>Delete</button>
        </div>
    </article>
  )
}

export default StudentCard
