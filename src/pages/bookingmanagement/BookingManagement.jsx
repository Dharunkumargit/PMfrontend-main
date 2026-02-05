import React, { useEffect, useState } from "react";
import Table from "../../components/Table";
import ViewBookingManagement from "./ViewBookingManagement";
import DeleteBooking from "./DeleteBooking";
import AddBookings from "./AddBookings";
import { BookImageIcon } from "lucide-react";
import axios from "axios";
import { API } from "../../../const";

const BookingManagement = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  const Columns = [
    { label: "Booking ID", key: "bookingId" },
    { label: "User", key: "userName" },
    { label: "Sport", key: "sportType" },
    { label: "Turf", key: "turfName" },
    { label: "Date & Time", key: "dateTime" },
    { label: "Amount", key: "amount" },
    { label: "Commission", key: "commission" },
    { label: "Status", key: "status" },
  ];

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      const res = await axios.get(`${API}/booking/getallbookings`);

      const data = Array.isArray(res.data) ? res.data : [];

      const formattedData = data.map(item => ({
        id: item._id,
        bookingId: item.bookingId,
        userName: item.user?.name || "N/A",
        sportType: item.sportType,
        turfName: item.turf?.name || "N/A",
        dateTime: `${new Date(item.bookingDate).toLocaleDateString()} | ${item.timeSlot}`,
        amount: `₹${item.amount}`,
        commission: `₹${item.commission ?? 0}`,
        status: item.status,
      }));

      setBookings(formattedData);
    } catch (err) {
      console.error("FETCH BOOKINGS ERROR:", err);
      setBookings([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Table
      title="Booking Management"
      pagetitle="Booking Management"
      colomns={Columns}
      tabledata={bookings}
      loading={loading}
      showEditButton={false}
      ViewModel={ViewBookingManagement}
      DeleteModal={DeleteBooking}
      routepoint="viewbookingmanagement"
      addButtonLabel="Add Bookings"
      addButtonIcon={<BookImageIcon size={22} />}
      AddModal={AddBookings}
    />
  );
};

export default BookingManagement;
