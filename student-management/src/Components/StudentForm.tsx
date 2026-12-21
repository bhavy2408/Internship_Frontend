import {useEffect , useState} from 'react'
import type {FormEvent , ChangeEvent} from 'react' 
import type {Student} from '../Types/Student'

interface StudentFormProps {
    onadd : (Student : Omit<Student , "id">)=>void
    editingStudent : Student | null
    onUpdate : (Student : Student) => void
    onCancel : () => void 
}

interface FormData {
    name : string
    age : string 
    email : string
    course : string 
}

const initialForm : FormData = {
    name : "",
    age : "",
    email : "",
    course : ""
}

function StudentForm({onadd , editingStudent , onCancel , onUpdate}:StudentFormProps) {
    const [form , setform ] = useState<FormData>(initialForm)

    useEffect(()=>{
        if(editingStudent){
            setform({
                name : editingStudent.name,
                age : String(editingStudent.age),
                email : editingStudent.email,
                course : editingStudent.course
            })
        }else{
            setform(initialForm)
        }
    } , [editingStudent])


    const handleChange = (e : ChangeEvent<HTMLInputElement | HTMLSelectElement>):void =>{
        setform({
            ...form,
            [e.target.name] : e.target.value
        })
    }


    const HandleSubmit = (e:FormEvent<HTMLFormElement>):void =>{
        e.preventDefault()

        const studentData ={
            name : form.name.trim(),
            age:Number(form.age),
            email : form.email.trim(),
            course : form.course
        }

        if (!studentData.name || !studentData.email ||
            !studentData.course || !form.age ||
            !Number.isFinite(studentData.age) ||
            studentData.age <= 0) {
            alert("Please enter valid student details.");
            return;
        }

        if(editingStudent){
            onUpdate({
                id : editingStudent.id,
                ...studentData
            })
        }else{
            onadd(studentData)
        }

        setform(initialForm)
    }


    return(
        <form
            onSubmit={HandleSubmit}
            className={`form-panel ${editingStudent ? 'editing-form' : ''}`}
        >
            <div className="mb-6">
                <span className={`form-label ${editingStudent ? 'bg-amber-100 text-amber-700' : 'bg-indigo-100 text-indigo-700'}`}>
                    {editingStudent ? "Editing mode" : "New student"}
                </span>
                <h2 className="mt-3 text-2xl font-bold text-slate-900">
                    {editingStudent ? "Update Student" : "Add Student"}
                </h2>
            </div>

            <div className="space-y-4">
                <input
                    className="form-input"
                    type="text"
                    name="name"
                    placeholder="Student Name"
                    value={form.name}
                    onChange={handleChange}
                    required
                />

                <input
                    className="form-input"
                    type="number"
                    name="age"
                    placeholder="Student Age"
                    value={form.age}
                    onChange={handleChange}
                    min="1"
                    required
                />

                <input
                    className="form-input"
                    type="email"
                    name="email"
                    placeholder="Student Email"
                    value={form.email}
                    onChange={handleChange}
                    required
                />

                <select
                    className="form-input"
                    name="course"
                    value={form.course}
                    onChange={handleChange}
                    required
                >
                    <option value="">Select Course</option>
                    <option value="B.Sc IT">B.Sc IT</option>
                    <option value="M.Sc IT">M.Sc IT</option>
                    <option value="BCA">BCA</option>
                    <option value="MCA">MCA</option>
                </select>
            </div>

            <div className="mt-6 flex gap-3">
                <button
                    type="submit"
                    className={`primary-button ${editingStudent ? 'editing-button' : ''}`}
                >
                    {editingStudent ? "Update Student" : "Add Student"}
                </button>

                {editingStudent && (
                    <button type="button" onClick={onCancel} className="cancel-button">
                        Cancel
                    </button>
                )}
            </div>
        </form>
    )
}

export default StudentForm

