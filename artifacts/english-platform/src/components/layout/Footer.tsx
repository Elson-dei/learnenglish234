export function Footer() {
  return (
    <footer className="w-full bg-white border-t border-border mt-auto">
      <div className="container mx-auto px-4 py-8 flex flex-col items-center justify-center gap-4">
        <h3 className="text-xl font-bold text-primary">LearnEnglish with Antonela</h3>
        <p className="text-sm text-muted-foreground">
          Created by Elson Gjergji &copy; {new Date().getFullYear()}
        </p>
      </div>
    </footer>
  );
}
