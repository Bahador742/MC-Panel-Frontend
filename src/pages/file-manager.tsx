import FileManagerPath from "../components/filemanager/path";
import Folders from "../components/filemanager/folders";
import Files from "../components/filemanager/files";

function FileManager() {
  return (
    <div className="paper p-2 bg-gray-950 flex">
      <Folders />
      <div className="flex flex-1 flex-col">
        <Files />
        <FileManagerPath />
      </div>
    </div>
  );
}

export default FileManager;
