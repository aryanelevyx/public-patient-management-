import {
  bookings,
  clinic,
  conversionTrend,
  faqs,
  metrics,
  notifications,
  requests,
  transcripts,
} from "../data/mock-data";

const wait = (ms = 260) => new Promise((resolve) => window.setTimeout(resolve, ms));

export const api = {
  async getDashboard() {
    await wait();
    return { clinic, metrics, notifications, transcripts, bookings, conversionTrend };
  },
  async getTranscripts() {
    await wait();
    return transcripts;
  },
  async getBookings() {
    await wait();
    return bookings;
  },
  async getFaqs() {
    await wait();
    return faqs;
  },
  async getRequests() {
    await wait();
    return requests;
  },
  async getAnalytics() {
    await wait();
    return { conversionTrend, transcripts, bookings };
  },
};
