import React from 'react';
import { Link } from 'react-router';
import { BarChart, Bar, Cell, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';

const TriangleBar = (props) => {
  const { fill, x, y, width, height } = props;
  return <path d={getPath(x, y, width, height)} stroke="none" fill={fill} />;
};

const getPath = (x, y, width, height) => {
  return `M${x},${y + height}C${x + width / 3},${y + height} ${x + width / 2},${y + height / 3}
  ${x + width / 2}, ${y}
  C${x + width / 2},${y + height / 3} ${x + (2 * width) / 3},${y + height} ${x + width}, ${y + height}
  Z`;
};

const RechartsBar = ({ appointments }) => {
  const colors = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', 'red', 'pink'];

  const data = appointments.map(appointment => ({
    Name: appointment.name,
    Fee: appointment.consultationFee
  }));

  return (
    <div>
      <div  className='flex mx-auto justify-center mt-8 text-black'>
      <BarChart
        width={900}
        height={350}
        data={data}
        margin={{
          top: 20,
          right: 30,
          left: 20,
          bottom: 5,
        }}
      >
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="Name" />
        <YAxis />
        <Tooltip />
        <Bar 
          dataKey="Fee" 
          shape={<TriangleBar />} 
          label={{ position: 'top' }}
        >
          {data.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
          ))}
        </Bar>
      </BarChart>

      </div>
      <div className="text-center py-8 space-y-2">
        <h3 className="text-3xl text-black font-bold">My Today Appointments</h3>
        <small className="text-gray-600">
          Our platform connects you with verified, experienced lawyers across various specialties — all at your convenience.
        </small>
      </div>
     <div className='flex justify-center'>
     <Link to={'/'}> <button className="btn bg-green-500 rounded-full border-0 mb-8">Book More Appointment</button></Link>
     </div>
    </div>
  );
};

export default RechartsBar;