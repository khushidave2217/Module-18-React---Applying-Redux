import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useState } from 'react'
import { ins, upd, del } from "../src/RtkCrud/RtkUserReducer"


const RtkUserComponent = () => {
     const [data, setData] = useState({
        name: "",
        age: ""
    })
    const alldata = useSelector((state) => state.User.data)
    const [id, setId] = useState('')
    const dispatch = useDispatch()

    const handleChange = (e) => {
        const { name, value } = e.target
        setData({
            ...data,
            [name]: value,
        }) 
    }

   const saveData = (e) => {
    e.preventDefault()
    if (id !== '') { 
        dispatch(upd({ id, data }))
    } else {
        dispatch(ins(data))
    }

    setData({ 
        name: "",
         age: "" 
        })
    setId('') 

    }
   const editData = (id) => {
    setId(id)
    let res = alldata.find((i, index) => index == id)
    setData(res)
}

  return (
    <div>
   <div>
            <form action="#" method='post' onSubmit={saveData}>
                Name:<input type="text" name="name" id="name" onChange={handleChange} value={data.name} /><br /><br />
                Age:<input type="text" name="age" id="age" onChange={handleChange} value={data.age} /><br /><br />

                <input type="submit" value='Save' />
            </form><br /><br />


            <table>
                <thead>
                    <tr>
                        <th>Id</th>
                        <th>Name</th>
                        <th>Age</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    {
                        alldata.map((i, index) => {
                            return (
                                <tr>
                                    <td>{index + 1}</td>
                                    <td>{i.name}</td>
                                    <td>{i.age}</td>
                                    <td><button onClick={() => editData(index)}>Edit</button></td>
                                    <td><button onClick={() => dispatch(del(index))}>Delete</button></td>

                                </tr>
                            )
                        })
                    }
                </tbody>
            </table>
        </div>
    </div>
  )
}

export default RtkUserComponent