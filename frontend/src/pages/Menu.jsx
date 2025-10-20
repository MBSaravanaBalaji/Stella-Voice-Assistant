import MenuManager from '../components/MenuManager';

export default function Menu() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Menu Management</h1>
      </div>
      <MenuManager />
    </div>
  );
}
