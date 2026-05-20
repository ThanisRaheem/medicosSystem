// // import React, { useState, useEffect } from 'react';
// // import axios from 'axios';
// // import { MdDelete, MdPictureAsPdf } from 'react-icons/md';
// // import { Link, useNavigate } from 'react-router-dom';
// // import Header from '../pages/Header';

// // const AppointmentsPage = () => {
// //     const [appointments, setAppointments] = useState([]);
// //     const [loading, setLoading] = useState(true);
// //     const [error, setError] = useState('');
// //     const navigate = useNavigate();

// //     useEffect(() => {

// //         const fetchAppointments = async () => {
// //             try {
// //                 const token = localStorage.getItem('authToken');
// //                 const userData = JSON.parse(localStorage.getItem('userData'));
                
// //                 if (!token || !userData) {
// //                     throw new Error('Please login to view appointments');
// //                 }

// //                 const userId = userData.userId || userData._id;
// //                 if (!userId) throw new Error('User ID not found');

// //                 const response = await axios.get(
// //                     `http://localhost:4000/AppointmentOperations/getappointment/user/${userId}`,
// //                     { headers: { 'Authorization': `Bearer ${token}` } }
// //                 );

// //                 setAppointments(response.data.appointments || []);
// //             } catch (err) {
// //                 setError(err.response?.data?.message || err.message);
// //             } finally {
// //                 setLoading(false);
// //             }
// //         };

// //         fetchAppointments();
// //     }, []);



// //     const handleDelete = async (id) => {
// //         if (!window.confirm('Are you sure you want to delete this appointment?')) return;
        
// //         try {
// //             const token = localStorage.getItem('authToken');
// //             await axios.delete(
// //                 `http://localhost:4000/AppointmentOperations/deleteappointment/${id}`,
// //                 { headers: { 'Authorization': `Bearer ${token}` } }
// //             );
// //             setAppointments(appointments.filter(appt => appt._id !== id));
// //         } catch (err) {
// //             alert(err.response?.data?.message || 'Failed to delete appointment');
// //         }
// //     };



// //     if (!localStorage.getItem('authToken')) {
// //         return (
// //             <div className="flex flex-col items-center justify-center min-h-screen bg-white">
// //                 <p className="mb-4 text-[#007BFF] font-medium">Please login to view appointments</p>
// //                 <Link to="/login" className="px-4 py-2 bg-[#007BFF] text-white rounded hover:opacity-90">
// //                     Go to Login
// //                 </Link>
// //             </div>
// //         );
// //     }

// //     if (loading) return <div className="text-center mt-20 text-[#007BFF] bg-white">Loading...</div>;
// //     if (error) return <div className="text-center mt-20 text-red-500 bg-white">{error}</div>;

// //     return (
// //         <div className="min-h-screen bg-white">
// //             <div className="bg-white">
// //                 <Header />
// //             </div>
// //             <div className="container mx-auto px-4 py-20 bg-white">
// //                 <h1 className="text-2xl font-bold mb-8 text-center text-[#007BFF]">Your Appointments</h1>

// //                 <button
// //                     onClick={() => navigate(-1)}
// //                     className="mb-6 px-4 py-2 bg-[#007BFF] text-white rounded hover:opacity-90"
// //                 >
// //                     Back
// //                 </button>

// //                 {appointments.length === 0 ? (
// //                     <p className="text-center text-[#007BFF]">No appointments found</p>
// //                 ) : (
// //                     <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
// //                         {appointments.map(appt => (
// //                             <div key={appt._id} className="bg-white p-6 rounded-lg shadow border border-[#007BFF]/20">
// //                                 <h3 className="font-bold text-lg mb-2 text-[#007BFF]">{appt.repname}</h3>
// //                                 <p className="mb-1 text-gray-700"><span className="font-semibold">Company:</span> {appt.company}</p>
// //                                 <p className="mb-1 text-gray-700"><span className="font-semibold">Contact:</span> {appt.contact}</p>
// //                                 <p className="mb-3 text-gray-700"><span className="font-semibold">Reason:</span> {appt.reason}</p>
// //                                 <p className="mb-3 text-gray-700"><span className="font-semibold">AppintmentDate:</span> {appt.date}</p>
// //                                 <p className="mb-3 text-gray-700"><span className="font-semibold">Time Slot:</span> {appt.atime}</p>
                                
// //                                 <div className="flex justify-end space-x-2">
// //                                 <button 
// //                                 onClick={() => alert('Download PDF functionality')}
// //                                 className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-all duration-200 shadow-md hover:shadow-lg"
// //                                  title="Save as Document">
// //                                 <MdPictureAsPdf size={18} />
// //                                  <span>Save as Doc</span>
// //                                   </button>

// //                                     <Link to='/Payment'><button 
// //                                         onClick={() => alert('Are you make payment now')}
// //                                         className="px-3 py-1 bg-[#007BFF] text-white rounded hover:opacity-90"
// //                                     >
// //                                         Pay
// //                                     </button></Link>
                                    

                                     
// //                                      <Link to={`/UpdateAppointmentPage/${appt._id}`}>
// //                                         <button    
// //                                         className="px-3 py-1 bg-[#007BFF] text-white rounded hover:opacity-90">
// //                                         Update
// //                                        </button></Link>


// //                                     <button 
// //                                         onClick={() => handleDelete(appt._id)}
// //                                         className="p-2 text-[#007BFF] hover:opacity-70"
// //                                         title="Delete"
// //                                     >
// //                                         <MdDelete size={20} />
// //                                     </button>
// //                                 </div>
// //                             </div>
// //                         ))}
// //                     </div>
// //                 )}
// //             </div>
// //         </div>
// //     );
// // };

// // export default AppointmentsPage;
// import React, { useState, useEffect } from 'react';
// import axios from 'axios';
// import { MdDelete, MdPictureAsPdf, MdEdit, MdPayment } from 'react-icons/md';
// import { Link, useNavigate } from 'react-router-dom';
// import Header from '../pages/Header';
// import { jsPDF } from "jspdf";
// import logo from '../logo.jpg';

// const AppointmentsPage = () => {
//     const [appointments, setAppointments] = useState([]);
//     const [loading, setLoading] = useState(true);
//     const [error, setError] = useState('');
//     const navigate = useNavigate();

//     useEffect(() => {
//         const fetchAppointments = async () => {
//             try {
//                 const token = localStorage.getItem('authToken');
//                 const userData = JSON.parse(localStorage.getItem('userData'));
                
//                 if (!token || !userData) {
//                     throw new Error('Please login to view appointments');
//                 }

//                 const userId = userData.userId || userData._id;
//                 if (!userId) throw new Error('User ID not found');

//                 const response = await axios.get(
//                     `http://localhost:4000/AppointmentOperations/getappointment/user/${userId}`,
//                     { headers: { 'Authorization': `Bearer ${token}` } }
//                 );

//                 setAppointments(response.data.appointments || []);
//             } catch (err) {
//                 setError(err.response?.data?.message || err.message);
//             } finally {
//                 setLoading(false);
//             }
//         };

//         fetchAppointments();
//     }, []);

//     const handleDelete = async (id) => {
//         if (!window.confirm('Are you sure you want to delete this appointment?')) return;
        
//         try {
//             const token = localStorage.getItem('authToken');
//             await axios.delete(
//                 `http://localhost:4000/AppointmentOperations/deleteappointment/${id}`,
//                 { headers: { 'Authorization': `Bearer ${token}` } }
//             );
//             setAppointments(appointments.filter(appt => appt._id !== id));
//         } catch (err) {
//             alert(err.response?.data?.message || 'Failed to delete appointment');
//         }
//     };

//     const generatePDF = (appointment) => {
//         const doc = new jsPDF();
//         let y = 20;
    
//         // Background and border
//         doc.setFillColor(255, 255, 255);
//         doc.rect(0, 0, 210, 297, 'F');
//         doc.setDrawColor(0); // Black border
//         doc.setLineWidth(1);
//         doc.rect(15, 15, 180, 267);
    
//         doc.setDrawColor(150); // Inner light gray
//         doc.setLineWidth(0.5);
//         doc.rect(18, 18, 174, 261);
    
//         doc.addImage(logo, 'SVG', 25, 25, 30, 30);
    
//         doc.setFontSize(20);
//         doc.setTextColor(0);
//         doc.setFont("helvetica", "bold");
//         doc.text("Company Meeting Summary", 105, 35, { align: 'center' });
    
//         doc.setFontSize(10);
//         doc.setFont("helvetica", "normal");
//         doc.setTextColor(80);
//         doc.text("Powered by RepDoctor Platform", 105, 42, { align: 'center' });
    
//         doc.setFontSize(16);
//         doc.setTextColor(0);
//         doc.setFont("helvetica", "bold");
//         doc.text("APPOINTMENT DETAILS", 105, 60, { align: 'center' });
    
//         const date = new Date().toLocaleDateString();
//         doc.setFontSize(10);
//         doc.setTextColor(80);
//         doc.text(`Generated on: ${date}`, 25, 75);
//         doc.text(`Ref #: ${appointment.appointmentRef || 'N/A'}`, 150, 75);
    
//         doc.setLineWidth(0.5);
//         doc.setDrawColor(0);
//         doc.line(25, 80, 185, 80);
    
//         y = 90;
    

//         doc.setFont("helvetica", "bold");
//         doc.setTextColor(0);
//         doc.setFontSize(12);
//         doc.text("Meeting Information", 25, y);
//         y += 8;
    
//         doc.setFont("helvetica", "normal");
//         doc.setFontSize(10);
//         doc.setTextColor(50);
//         doc.text(`Representative: ${appointment.repName || 'N/A'}`, 30, y);
//         doc.text(`Doctor: ${appointment.doctorName || 'N/A'}`, 110, y);
//         y += 6;
//         doc.text(`Date: ${appointment.date || 'N/A'}`, 30, y);
//         doc.text(`Time: ${appointment.time || 'N/A'}`, 110, y);
//         y += 6;
//         doc.text(`Location: ${appointment.location || 'N/A'}`, 30, y);
//         y += 10;

//         doc.setFont("helvetica", "bold");
//         doc.text("Purpose of Meeting", 25, y);
//         y += 6;
    
//         doc.setFont("helvetica", "normal");
//         doc.text(appointment.purpose || 'No purpose provided.', 30, y);
//         y += 10;
    

//         doc.setFont("helvetica", "italic");
//         doc.setFontSize(10);
//         doc.setTextColor(100);
//         doc.text("Thank you for using MEDICOS to schedule your professional meetings.", 105, y, { align: 'center' });
    
//         doc.save(`appointment_${appointment.appointmentRef || appointment._id}.pdf`);
//     };
    
//     if (!localStorage.getItem('authToken')) {
//         return (
//             <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 p-4">
//                 <div className="max-w-md w-full bg-white p-8 rounded-xl shadow-sm text-center">
//                     <h3 className="text-xl font-semibold text-gray-800 mb-2">Session Expired</h3>
//                     <p className="text-gray-600 mb-6">Please login to view your appointments</p>
//                     <Link 
//                         to="/login" 
//                         className="inline-block px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors shadow-md"
//                     >
//                         Go to Login
//                     </Link>
//                 </div>
//             </div>
//         );
//     }

//     if (loading) return (
//         <div className="min-h-screen bg-gray-50 flex items-center justify-center">
//             <div className="text-center">
//                 <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-600 mx-auto mb-4"></div>
//                 <p className="text-gray-700">Loading your appointments...</p>
//             </div>
//         </div>
//     );

//     if (error) return (
//         <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
//             <div className="max-w-md w-full bg-white p-6 rounded-lg shadow-sm">
//                 <h3 className="text-lg font-medium text-red-600 mb-3">Error Loading Appointments</h3>
//                 <p className="text-gray-600 mb-5">{error}</p>
//                 <div className="flex space-x-3">
//                     <button 
//                         onClick={() => window.location.reload()}
//                         className="flex-1 px-4 py-2 bg-gray-200 text-gray-800 rounded hover:bg-gray-300 transition-colors"
//                     >
//                         Try Again
//                     </button>
//                     <button 
//                         onClick={() => navigate('/')}
//                         className="flex-1 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors"
//                     >
//                         Return Home
//                     </button>
//                 </div>
//             </div>
//         </div>
//     );

//     return (
//         <div className="min-h-screen bg-gray-50">
//             <Header />
            
//             <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
//                 <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8">
//                     <div className="mb-4 sm:mb-0">
//                         <h1 className="text-2xl font-bold text-gray-900">My Appointments</h1>
//                         <p className="text-gray-600 mt-1">View and manage your scheduled appointments</p>
//                     </div>
//                     <div className="flex space-x-3 w-full sm:w-auto">
//                         <button
//                             onClick={() => navigate(-1)}
//                             className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md shadow-sm hover:bg-gray-50 focus:outline-none"
//                         >
//                             Back
//                         </button>
//                     </div>
//                 </div>

//                 {appointments.length === 0 ? (
//                     <div className="bg-white overflow-hidden shadow rounded-lg">
//                         <div className="px-4 py-5 sm:p-6 text-center">
//                             <svg
//                                 className="mx-auto h-12 w-12 text-gray-400"
//                                 fill="none"
//                                 viewBox="0 0 24 24"
//                                 stroke="currentColor"
//                                 aria-hidden="true"
//                             >
//                                 <path
//                                     strokeLinecap="round"
//                                     strokeLinejoin="round"
//                                     strokeWidth={2}
//                                     d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
//                                 />
//                             </svg>
//                             <h3 className="mt-2 text-lg font-medium text-gray-900">No appointments</h3>
//                             <p className="mt-1 text-sm text-gray-500">You haven't scheduled any appointments yet.</p>
//                             <div className="mt-6">
//                                 <button
//                                     onClick={() => navigate('/book-appointment')}
//                                     className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none"
//                                 >
//                                     Book New Appointment
//                                 </button>
//                             </div>
//                         </div>
//                     </div>
//                 ) : (
//                     <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
//                         {appointments.map(appt => (
//                             <div key={appt._id} className="bg-white overflow-hidden shadow rounded-lg divide-y divide-gray-200">
//                                 <div className="px-4 py-5 sm:px-6">
//                                     <div className="flex items-center justify-between">
//                                         <h3 className="text-lg leading-6 font-medium text-gray-900">{appt.repname}</h3>
//                                         <span className={`px-2 py-1 text-xs font-semibold rounded-full ${
//                                             appt.status === 'Completed' 
//                                                 ? 'bg-green-100 text-green-800' 
//                                                 : appt.status === 'Cancelled' 
//                                                     ? 'bg-red-100 text-red-800' 
//                                                     : 'bg-blue-100 text-blue-800'
//                                         }`}>
//                                             {appt.status || 'Scheduled'}
//                                         </span>
//                                     </div>
//                                     <p className="mt-1 text-sm text-gray-500">{appt.company}</p>
//                                 </div>
//                                 <div className="px-4 py-5 sm:p-6">
//                                     <dl className="grid grid-cols-1 gap-x-4 gap-y-4 sm:grid-cols-2">
//                                         <div className="sm:col-span-2">
//                                             <dt className="text-sm font-medium text-gray-500">Reason</dt>
//                                             <dd className="mt-1 text-sm text-gray-900">{appt.reason}</dd>
//                                         </div>
//                                         <div>
//                                             <dt className="text-sm font-medium text-gray-500">Contact</dt>
//                                             <dd className="mt-1 text-sm text-gray-900">{appt.contact}</dd>
//                                         </div>
//                                         <div>
//                                             <dt className="text-sm font-medium text-gray-500">Date</dt>
//                                             <dd className="mt-1 text-sm text-gray-900">{appt.date}</dd>
//                                         </div>
//                                         <div>
//                                             <dt className="text-sm font-medium text-gray-500">Time</dt>
//                                             <dd className="mt-1 text-sm text-gray-900">{appt.atime}</dd>
//                                         </div>
//                                     </dl>
//                                 </div>
//                                 <div className="px-4 py-4 sm:px-6">
//                                     <div className="flex justify-end space-x-3">
//                                         <button
//                                             onClick={() => generatePDF(appt)}
//                                             className="inline-flex items-center px-3 py-2 border border-gray-300 shadow-sm text-sm leading-4 font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none"
//                                             title="Download PDF"
//                                         >
//                                             <MdPictureAsPdf className="-ml-0.5 mr-2 h-4 w-4" />
//                                             PDF
//                                         </button>
//                                         <Link 
//                                             to={`/Payment`}
//                                             className="inline-flex items-center px-3 py-2 border border-transparent text-sm leading-4 font-medium rounded-md shadow-sm text-white bg-green-600 hover:bg-green-700 focus:outline-none"
//                                         >
//                                             <MdPayment className="-ml-0.5 mr-2 h-4 w-4" />
//                                             Pay
//                                         </Link>
//                                         <Link 
//                                             to={`/UpdateAppointmentPage/${appt._id}`}
//                                             className="inline-flex items-center px-3 py-2 border border-transparent text-sm leading-4 font-medium rounded-md shadow-sm text-white bg-yellow-600 hover:bg-yellow-700 focus:outline-none"
//                                         >
//                                             <MdEdit className="-ml-0.5 mr-2 h-4 w-4" />
//                                             Edit
//                                         </Link>
//                                         <button
//                                             onClick={() => handleDelete(appt._id)}
//                                             className="inline-flex items-center px-3 py-2 border border-transparent text-sm leading-4 font-medium rounded-md shadow-sm text-white bg-red-600 hover:bg-red-700 focus:outline-none"
//                                         >
//                                             <MdDelete className="-ml-0.5 mr-2 h-4 w-4" />
//                                         </button>
//                                     </div>
//                                 </div>
//                             </div>
//                         ))}
//                     </div>
//                 )}
//             </main>
//         </div>
//     );
// };

// export default AppointmentsPage;
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { MdDelete, MdPictureAsPdf, MdEdit, MdPayment, MdFilterList } from 'react-icons/md';
import { Link, useNavigate } from 'react-router-dom';
import Header from '../pages/Header';
import { jsPDF } from "jspdf";
import logo from '../logo.jpg';

const AppointmentsPage = () => {
    const [appointments, setAppointments] = useState([]);
    const [filteredAppointments, setFilteredAppointments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [filters, setFilters] = useState({
        date: '',
        outcome: ''
    });
    const navigate = useNavigate();

    useEffect(() => {
        const fetchAppointments = async () => {
            try {
                const token = localStorage.getItem('authToken');
                const userData = JSON.parse(localStorage.getItem('userData'));
                
                if (!token || !userData) {
                    throw new Error('Please login to view appointments');
                }

                const userId = userData.userId || userData._id;
                if (!userId) throw new Error('User ID not found');

                const response = await axios.get(
                    `http://localhost:4000/AppointmentOperations/getappointment/user/${userId}`,
                    { headers: { 'Authorization': `Bearer ${token}` } }
                );

                setAppointments(response.data.appointments || []);
            } catch (err) {
                setError(err.response?.data?.message || err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchAppointments();
    }, []);

    useEffect(() => {
        // Apply filters whenever appointments or filters change
        let filtered = [...appointments];
        
        if (filters.date) {
            filtered = filtered.filter(appt => appt.date === filters.date);
        }
        
        if (filters.outcome) {
            filtered = filtered.filter(appt => appt.outcome === filters.outcome);
        }
        
        setFilteredAppointments(filtered);
    }, [appointments, filters]);

    const handleFilterChange = (e) => {
        const { name, value } = e.target;
        setFilters(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete this appointment?')) return;
        
        try {
            const token = localStorage.getItem('authToken');
            await axios.delete(
                `http://localhost:4000/AppointmentOperations/deleteappointment/${id}`,
                { headers: { 'Authorization': `Bearer ${token}` } }
            );
            setAppointments(appointments.filter(appt => appt._id !== id));
        } catch (err) {
            alert(err.response?.data?.message || 'Failed to delete appointment');
        }
    };

    const generatePDF = (appointment) => {
        const doc = new jsPDF();
        let y = 20;
    
        // Background and border
        doc.setFillColor(255, 255, 255);
        doc.rect(0, 0, 210, 297, 'F');
        doc.setDrawColor(0); // Black border
        doc.setLineWidth(1);
        doc.rect(15, 15, 180, 267);
    
        doc.setDrawColor(150); // Inner light gray
        doc.setLineWidth(0.5);
        doc.rect(18, 18, 174, 261);
    
        doc.addImage(logo, 'SVG', 25, 25, 30, 30);
    
        doc.setFontSize(20);
        doc.setTextColor(0);
        doc.setFont("helvetica", "bold");
        doc.text("Company Meeting Summary", 105, 35, { align: 'center' });
    
        doc.setFontSize(10);
        doc.setFont("helvetica", "normal");
        doc.setTextColor(80);
        doc.text("Powered by RepDoctor Platform", 105, 42, { align: 'center' });
    
        doc.setFontSize(16);
        doc.setTextColor(0);
        doc.setFont("helvetica", "bold");
        doc.text("APPOINTMENT DETAILS", 105, 60, { align: 'center' });
    
        const date = new Date().toLocaleDateString();
        doc.setFontSize(10);
        doc.setTextColor(80);
        doc.text(`Generated on: ${date}`, 25, 75);
        doc.text(`Ref #: ${appointment.appointmentRef || 'N/A'}`, 150, 75);
    
        doc.setLineWidth(0.5);
        doc.setDrawColor(0);
        doc.line(25, 80, 185, 80);
    
        y = 90;
    

        doc.setFont("helvetica", "bold");
        doc.setTextColor(0);
        doc.setFontSize(12);
        doc.text("Meeting Information", 25, y);
        y += 8;
    
        doc.setFont("helvetica", "normal");
        doc.setFontSize(10);
        doc.setTextColor(50);
        doc.text(`Representative: ${appointment.repName || 'N/A'}`, 30, y);
        doc.text(`Doctor: ${appointment.doctorName || 'N/A'}`, 110, y);
        y += 6;
        doc.text(`Date: ${appointment.date || 'N/A'}`, 30, y);
        doc.text(`Time: ${appointment.time || 'N/A'}`, 110, y);
        y += 6;
        doc.text(`Location: ${appointment.location || 'N/A'}`, 30, y);
        y += 10;

        doc.setFont("helvetica", "bold");
        doc.text("Purpose of Meeting", 25, y);
        y += 6;
    
        doc.setFont("helvetica", "normal");
        doc.text(appointment.purpose || 'No purpose provided.', 30, y);
        y += 10;
    

        doc.setFont("helvetica", "italic");
        doc.setFontSize(10);
        doc.setTextColor(100);
        doc.text("Thank you for using MEDICOS to schedule your professional meetings.", 105, y, { align: 'center' });
    
        doc.save(`appointment_${appointment.appointmentRef || appointment._id}.pdf`);
    };
    
    if (!localStorage.getItem('authToken')) {
        return (
            <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 p-4">
                <div className="max-w-md w-full bg-white p-8 rounded-xl shadow-sm text-center">
                    <h3 className="text-xl font-semibold text-gray-800 mb-2">Session Expired</h3>
                    <p className="text-gray-600 mb-6">Please login to view your appointments</p>
                    <Link 
                        to="/login" 
                        className="inline-block px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors shadow-md"
                    >
                        Go to Login
                    </Link>
                </div>
            </div>
        );
    }

    if (loading) return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center">
            <div className="text-center">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-600 mx-auto mb-4"></div>
                <p className="text-gray-700">Loading your appointments...</p>
            </div>
        </div>
    );

    if (error) return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
            <div className="max-w-md w-full bg-white p-6 rounded-lg shadow-sm">
                <h3 className="text-lg font-medium text-red-600 mb-3">Error Loading Appointments</h3>
                <p className="text-gray-600 mb-5">{error}</p>
                <div className="flex space-x-3">
                    <button 
                        onClick={() => window.location.reload()}
                        className="flex-1 px-4 py-2 bg-gray-200 text-gray-800 rounded hover:bg-gray-300 transition-colors"
                    >
                        Try Again
                    </button>
                    <button 
                        onClick={() => navigate('/')}
                        className="flex-1 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors"
                    >
                        Return Home
                    </button>
                </div>
            </div>
        </div>
    );

    return (
        <div className="min-h-screen bg-gray-50">
            <Header />
            
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8">
                        <div className="flex space-x-3 w-full sm:w-auto">
                            <button
                                onClick={() => navigate(-1)}
                                className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md shadow-sm hover:bg-gray-50 focus:outline-none"
                            >
                                Back
                            </button>
                        </div>
                    </div>


                 <center></center>    
                    <br />

                {filteredAppointments.length === 0 ? (
                    <div className="bg-white overflow-hidden shadow rounded-lg">
                        <div className="px-4 py-5 sm:p-6 text-center">
                            <svg
                                className="mx-auto h-12 w-12 text-gray-400"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                                aria-hidden="true"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
                                />
                            </svg>
                            <h3 className="mt-2 text-lg font-medium text-gray-900">No appointments</h3>
                            <p className="mt-1 text-sm text-gray-500">You haven't scheduled any appointments yet.</p>
                            <div className="mt-6">
                                <button
                                    onClick={() => navigate('/book-appointment')}
                                    className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none"
                                >
                                    Book New Appointment
                                </button>
                            </div>
                        </div>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                        {filteredAppointments.map(appt => (
                            <div key={appt._id} className="bg-white overflow-hidden shadow rounded-lg divide-y divide-gray-200">
                                <div className="px-4 py-5 sm:px-6">
                                    <div className="flex items-center justify-between">
                                        <h3 className="text-lg leading-6 font-medium text-gray-900">{appt.repname}</h3>
                                        <span className={`px-2 py-1 text-xs font-semibold rounded-full ${
                                            appt.outcome === 'Successful' 
                                                ? 'bg-green-100 text-green-800' 
                                                : appt.outcome === 'Failed' 
                                                    ? 'bg-red-100 text-red-800' 
                                                    : 'bg-yellow-100 text-yellow-800'
                                        }`}>
                                            {appt.outcome || 'Pending'}
                                        </span>
                                    </div>
                                    <p className="mt-1 text-sm text-gray-500">{appt.company}</p>
                                </div>
                                <div className="px-4 py-5 sm:p-6">
                                    <dl className="grid grid-cols-1 gap-x-4 gap-y-4 sm:grid-cols-2">
                                        <div className="sm:col-span-2">
                                            <dt className="text-sm font-medium text-gray-500">Reason</dt>
                                            <dd className="mt-1 text-sm text-gray-900">{appt.reason}</dd>
                                        </div>
                                        <div>
                                            <dt className="text-sm font-medium text-gray-500">Contact</dt>
                                            <dd className="mt-1 text-sm text-gray-900">{appt.contact}</dd>
                                        </div>
                                        <div>
                                            <dt className="text-sm font-medium text-gray-500">Date</dt>
                                            <dd className="mt-1 text-sm text-gray-900">{appt.date}</dd>
                                        </div>
                                        <div>
                                            <dt className="text-sm font-medium text-gray-500">Time</dt>
                                            <dd className="mt-1 text-sm text-gray-900">{appt.atime}</dd>
                                        </div>
                                    </dl>
                                </div>
                                <div className="px-4 py-4 sm:px-6">
                                    <div className="flex justify-end space-x-3">
                                        <button
                                            onClick={() => generatePDF(appt)}
                                            className="inline-flex items-center px-3 py-2 border border-gray-300 shadow-sm text-sm leading-4 font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none"
                                            title="Download PDF"
                                        >
                                            <MdPictureAsPdf className="-ml-0.5 mr-2 h-4 w-4" />
                                            PDF
                                        </button>
                                        <Link 
                                            to={`/Payment`}
                                            className="inline-flex items-center px-3 py-2 border border-transparent text-sm leading-4 font-medium rounded-md shadow-sm text-white bg-green-600 hover:bg-green-700 focus:outline-none"
                                        >
                                            <MdPayment className="-ml-0.5 mr-2 h-4 w-4" />
                                            Pay
                                        </Link>
                                        <Link 
                                            to={`/UpdateAppointmentPage/${appt._id}`}
                                            className="inline-flex items-center px-3 py-2 border border-transparent text-sm leading-4 font-medium rounded-md shadow-sm text-white bg-yellow-600 hover:bg-yellow-700 focus:outline-none"
                                        >
                                            <MdEdit className="-ml-0.5 mr-2 h-4 w-4" />
                                            Edit
                                        </Link>
                                        <button
                                            onClick={() => handleDelete(appt._id)}
                                            className="inline-flex items-center px-3 py-2 border border-transparent text-sm leading-4 font-medium rounded-md shadow-sm text-white bg-red-600 hover:bg-red-700 focus:outline-none"
                                        >
                                            <MdDelete className="-ml-0.5 mr-2 h-4 w-4" />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </main>
        </div>
    );
};

export default AppointmentsPage;