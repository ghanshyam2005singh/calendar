import Calendar from "./components/Calendar";

export const metadata = {
  title: "Wall Calendar - Interactive Date & Notes",
  description: "Beautiful wall calendar with date range selection and notes",
};

export default function Home() {
  return (
    <main>
      <Calendar />
    </main>
  );
}