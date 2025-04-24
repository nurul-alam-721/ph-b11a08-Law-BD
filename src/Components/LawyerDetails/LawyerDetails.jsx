import React from "react";
import { useLoaderData, useNavigate, useParams } from "react-router";
import { BiRegistered, BiError } from "react-icons/bi";
import { toast } from 'react-toastify';

const LawyerDetails = () => {
  const { id } = useParams();
  const lawyerData = useLoaderData();
  const navigate = useNavigate();
  const singleData = lawyerData.find((lawyer) => lawyer.id === parseInt(id));

  const {
    name,
    image,
    experience,
    licenseNumber,
    speciality,
    consultationFee,
    availability,
  } = singleData;

  const HandleAppointNow = () => {
    const appointment = { id, name, speciality, consultationFee };

    const existing = JSON.parse(localStorage.getItem('appointments')) || [];

    const alreadyExists = existing.find(app => app.id === appointment.id);

    if (!alreadyExists) {
      const updateAppointment = JSON.stringify([...existing, appointment]);
      localStorage.setItem('appointments', updateAppointment);
      toast.success(`Appointment scheduled for ${name} successfully!`);
      navigate('/bookings');
    } else {
      toast.error(`Appointment for ${name} is already scheduled today.`);
    }
  };

  const days = availability.split(",");

  return (
    <div>
      <div className="text-center max-w-2xl mx-auto my-8">
        <h3 className="text-black font-bold text-3xl">
          Lawyer’s Profile Details
        </h3>
        <small className="text-gray-600">
          Skilled lawyer with expertise in civil, criminal, and corporate law.
          Committed to providing reliable legal advice, strong representation,
          and tailored solutions to meet every client’s unique needs.
        </small>
      </div>

      <div className="md:flex p-4 gap-6 items-center text-gray-600 max-w-4xl border-2 border-blue-100 rounded-2xl shadow mx-auto my-4">
        <img
          src={image}
          className="h-52 w-52 object-cover rounded-xl shadow-xl"
          alt="Lawyer"
        />
        <div className="space-y-2">
          <div className="flex gap-2 mt-4">
            <h3 className="text-blue-600 text-sm font-semibold bg-blue-50 px-6 py-2 rounded-full">
              {experience}
            </h3>
          </div>
          <h4 className="text-2xl text-black font-bold">{name}</h4>
          <div className="md:flex items-center gap-20">
            <p>{speciality}</p>
            <div className="flex items-center gap-1">
              <span>
                <BiRegistered />
              </span>
              <small>License No: {licenseNumber}</small>
            </div>
          </div>
          <div className="flex gap-4 flex-wrap items-center">
            <p className="font-semibold">Availability:</p>
            {days.map((day, index) => (
              <button
                key={index}
                className="text-amber-500 border-1 bg-amber-50 rounded-full px-3 py-1 shadow hover:bg-green-200 hover:text-black">
                {day}
              </button>
            ))}
          </div>
          <p className="font-semibold">
            Consultation Fee:
            <span className="text-green-500 font-bold"> {consultationFee}</span>
          </p>
        </div>
      </div>

      <div className="flex w-full flex-col text-black">
        <h3 className="text-2xl font-bold text-center">Book an Appointment</h3>
        <div className="md:flex justify-between text-center py-6 border-t my-4 px-30 border-b border-dashed">
          <h3>Availability</h3>
          <h3 className="text-cyan-500 font-semibold">Lawyer available today</h3>
        </div>
        <div className="text-amber-400 flex items-center gap-1 my-4">
          <BiError className="text-6xl md:text-xl"/>
          <small>
            Due to high patient volume, we are currently accepting appointments
            for today only. We appreciate your understanding and cooperation.
          </small>
        </div>
        <div>
          <button
            onClick={HandleAppointNow}
            className="btn bg-green-500 w-full rounded-full border-0 mb-8">
            Book Appointment Now
          </button>
        </div>
      </div>
    </div>
  );
};

export default LawyerDetails;
