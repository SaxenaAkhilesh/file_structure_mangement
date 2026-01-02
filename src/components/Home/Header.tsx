import { useState } from "react";
import logo from "../../assets/images/logo.png";
import { Plus } from 'lucide-react';
import Dialog from "../../utlis/Dialog";
import Button from "../../utlis/Button";
import { getCurrentDateTime } from "../../utlis/ResulabeFunction";
import { ChevronLeft } from 'lucide-react';


const Header = (props: any) => {
    const { fileFolderData, setFileFolderData, value, setValue, indexing, backToCurrentFolderFileData } = props;
    const [toggle, setToggle] = useState({
        file: false, folder: false
    });
    const [fileOrFolderName, setFileFolderName] = useState("")

    const checkFileAlreadyExistInData = (name: string) => {
        return fileFolderData.find(
            (elem: { name: string; type: string }) =>
                elem.name.toLowerCase() === name.toLowerCase() &&
                elem.type === (toggle.file ? "file" : "folder")
        );
    };


    const addByPath = (
        list: any[],
        path: number[],
        newNode: any
    ): any[] => {
        if (path.length === 0) {
            // add at root
            return [...list, newNode];
        }

        const [index, ...rest] = path;

        return list?.map((item, i) => {
            if (i === index && item.type === "folder") {
                return {
                    ...item,
                    data: addByPath(item.data || [], rest, newNode),
                };
            }
            return item;
        });
    };


    const addFile = () => {
        if (!fileOrFolderName.trim()) return;

        const newNode = {
            id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
            create_at: getCurrentDateTime(),
            name: fileOrFolderName,
            type: toggle.file ? "file" : "folder",
            notes: "",
            data: [],
        };

        const updatedData = addByPath(fileFolderData, indexing, newNode);

        setFileFolderData(updatedData);
        setToggle({ file: false, folder: false });
        setFileFolderName("");
    };




    return (
        <div
            className="flex flex-row justify-between items-center bg-slate-800 h-[60px] px-3 fixed w-[100%]">
            <div className="h-[50px] w-[10%] p-1">
                <img src={logo} alt="logo" className="w-[50px]" />
            </div>
            <div className="w-[30%]">
                <input
                    type="text"
                    placeholder="search by name and file..."
                    value={value}
                    onChange={(e) => { setValue(e.target.value)}}
                    className="border rounded-[5px] px-3 py-1 text-[14px] w-[100%] focus:border-2 focus:border-green-900 focus:outline-none"
                />
            </div>
            <div className="w-[18%] flex flex-row gap-2">
                <div className="flex flex-row justify-center items-center gap-1 border-2 border-white rounded-[5px] px-3 py-1 cursor-pointer" onClick={() => { backToCurrentFolderFileData() }}>
                    <ChevronLeft color="white" size={14} />
                    <span className="text-[13px] text-white">
                        Back
                    </span>
                </div>
                <div className="flex flex-row justify-center items-center gap-1 border-2 border-white rounded-[5px] px-3 py-1 cursor-pointer" onClick={() => { setToggle((prev: any) => ({ ...prev, file: true })) }}>
                    <Plus color="white" size={14} />
                    <span className="text-[13px] text-white">
                        File
                    </span>
                </div>
                <div className="flex flex-row justify-center items-center gap-1 border-2 border-white rounded-[5px] px-3 py-1 cursor-pointer" onClick={() => { setToggle((prev: any) => ({ ...prev, folder: true })) }}>
                    <Plus color="white" size={14} />
                    <span className="text-[13px] text-white">
                        Folder
                    </span>
                </div>
            </div>
            <Dialog
                open={toggle.file || toggle.folder}
            >
                <div className="flex flex-col h-auto p-10 gap-4 w-[30rem]">
                    {/* Heading */}
                    <div className="text-black text-[18px] font-semibold tracking-[0.2px] text-center">
                        Enter Your {toggle.file === true ? "File" : "Folder"}  Name
                    </div>

                    {/* Input */}
                    <input
                        type="text"
                        value={fileOrFolderName}
                        onChange={(e) => { setFileFolderName(e.target.value) }}
                        placeholder={`Enter ${toggle.file === true ? "file" : "folder"} name`}
                        className="w-full max-w-xs rounded border-2 border-gray-300 px-3 py-2 text-sm
               focus:border-red-500 focus:outline-none"
                    />

                    {/* Buttons */}
                    <div className="flex gap-3 pt-2 flex flex-row justify-start">
                        <Button variant="primary" onClick={() => { addFile() }}>
                            Add {toggle.file === true ? "File" : "Folder"}
                        </Button>
                        <Button variant="secondary" onClick={() => { setToggle((prev: any) => ({ ...prev, file: false, folder: false })) }}>
                            Cancel
                        </Button>
                    </div>
                </div>

            </Dialog>
        </div>
    )
}

export default Header;