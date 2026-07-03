function Header({ unfinishedCount }) {
  return (
    <header className="mb-6 text-center">
      <h1 className="text-3xl font-bold text-blue-600 sm:text-4xl">
        Todo List App
      </h1>

      <p className="mt-2 text-sm text-slate-500 sm:text-base">
        Aplikasi sederhana untuk mencatat tugas harian
      </p>

      <div className="mt-4 rounded-xl bg-blue-50 px-4 py-3 text-blue-700">
        <p className="font-semibold">
          Todo belum selesai: {unfinishedCount}
        </p>
      </div>
    </header>
  );
}

export default Header;