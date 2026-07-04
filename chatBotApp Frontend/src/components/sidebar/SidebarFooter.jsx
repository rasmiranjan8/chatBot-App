function SidebarFooter() {
  return (
    <div className="border-t p-4">
      <div className="flex items-center gap-3">
        <div
          className="
                    flex
                    h-10
                    w-10
                    items-center
                    justify-center
                    rounded-full
                    bg-black
                    text-white
                    "
        >
          R
        </div>

        <div>
          <h3 className="font-medium">Rasmiranjan</h3>

          <p className="text-sm text-gray-500">Free Plan</p>
        </div>
      </div>
    </div>
  );
}

export default SidebarFooter;
