import Header from '@/components/Header';
import UserList from '@/components/UserList';
import ExamGrid from '@/components/ExamGrid';
import FooterBar from '@/components/FooterBar';

export default function Home() {
  return (
    <div className="h-screen flex flex-col bg-[#F5F7FA] overflow-hidden">
      <Header />
      <div className="flex-1 flex overflow-hidden">
        <UserList />
        <div className="flex-1 flex flex-col min-w-0">
          <ExamGrid />
          <FooterBar />
        </div>
      </div>
    </div>
  );
}
