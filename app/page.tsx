"use client";

import { useState } from "react";

export default function UsersPage() {

const [showModal,setShowModal] = useState(false);

return (

<div className="p-10">

<div className="flex justify-between mb-6">

<div>
<h1 className="text-2xl font-bold">User Management</h1>
<p className="text-gray-500">Manage system access and roles</p>
</div>

<button
onClick={()=>setShowModal(true)}
className="bg-black text-white px-4 py-2 rounded"
>
Add User
</button>

</div>


<input
placeholder="Search users..."
className="border p-3 w-full rounded mb-6"
/>


<table className="w-full border">

<thead className="bg-gray-100">

<tr>
<th className="p-3 text-left">Full Name</th>
<th className="p-3 text-left">Username</th>
<th className="p-3 text-left">Role</th>
<th className="p-3 text-left">Created</th>
</tr>

</thead>

<tbody>

<tr>
<td className="p-3">System Administrator</td>
<td className="p-3">admin</td>
<td className="p-3">ADMIN</td>
<td className="p-3">23/02/2026</td>
</tr>

</tbody>

</table>

{showModal && (

<div className="fixed inset-0 bg-black/40 flex items-center justify-center">

<div className="bg-white p-6 rounded w-[400px]">

<h2 className="text-xl font-bold mb-4">Add User</h2>

<input placeholder="Full Name" className="border p-2 w-full mb-3"/>
<input placeholder="Username" className="border p-2 w-full mb-3"/>
<input placeholder="Password" className="border p-2 w-full mb-3"/>

<select className="border p-2 w-full mb-4">
<option>Admin</option>
<option>Cashier</option>
<option>Store Keeper</option>
</select>

<button className="bg-black text-white px-4 py-2 rounded">
Create User
</button>

</div>

</div>

)}

</div>

);
}