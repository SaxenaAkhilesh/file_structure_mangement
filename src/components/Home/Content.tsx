import folder from "../../assets/images/folder.png";
import file from "../../assets/images/file.png";
import { useEffect, useState } from "react";
import Button from "../../utlis/Button";
import FileEditor from "./FileEditor";

const Content = (props: any) => {
    const { fileFolderData, setFileFolderData, indexing, setIndexing } = props;
    const [openFileOrFolderData, setOpenFileOrFolderData] = useState({
        toggle: "", data: {}
    });

    const [contextMenu, setContextMenu] = useState<{
        visible: boolean;
        x: number;
        y: number;
        item: any;
    }>({
        visible: false,
        x: 0,
        y: 0,
        item: null,
    });

    const deleteById = (list: any[], id: string): any[] => {
        return list
            .filter(item => item.id !== id) // remove if match at this level
            .map(item => {
                if (item.data && item.data.length > 0) {
                    return {
                        ...item,
                        data: deleteById(item.data, id), // recurse into children
                    };
                }
                return item;
            });
    };

    // ✅ Delete file or folder
    const deleteFileOrFolder = (id: string) => {
        setFileFolderData((prev: any[]) => deleteById(prev, id));
        setContextMenu({ ...contextMenu, visible: false });
    };

    // ✅ Right click handler
    const handleRightClick = (e: React.MouseEvent, elem: any) => {
        e.preventDefault(); // ❌ disable browser menu

        setContextMenu({
            visible: true,
            x: e.clientX,
            y: e.clientY,
            item: elem,
        });
    };

    // ✅ Close menu on outside click
    useEffect(() => {
        const closeMenu = () =>
            setContextMenu((prev) => ({ ...prev, visible: false }));

        window.addEventListener("click", closeMenu);
        return () => window.removeEventListener("click", closeMenu);
    }, []);

    const handleDoubleClick = (elem: any, index: number) => {
        if (elem.type === "folder") {
            const copyArrayData: any = Array.from(indexing);
            copyArrayData.push(index)
            setIndexing(copyArrayData)
        }
        setOpenFileOrFolderData({ ...openFileOrFolderData, toggle: elem.type, data: elem })
    }

    const updateDescription = (
        list: any[],
        id: string,
        description: string
    ): any[] => {
        return list.map(item => {
            if (item.id === id) {
                return {
                    ...item,
                    notes: description,
                };
            }

            if (item.data && item.data.length > 0) {
                return {
                    ...item,
                    data: updateDescription(item.data, id, description),
                };
            }

            return item;
        });
    };

    const UpdateContentDescription = (id: string, description: any) => {
        setFileFolderData((prev: any[]) => updateDescription(prev, id, description));
        setOpenFileOrFolderData({ ...openFileOrFolderData, toggle: "", data: {} })
    }

    return (
        <div
            className="min-h-screen bg-slate-700 p-5 pt-[5rem]"
            onContextMenu={(e) => e.preventDefault()} // global disable
        >
            {/* FILE GRID */}
            <div className="grid grid-cols-[repeat(auto-fill,minmax(100px,1fr))] gap-4">
                {fileFolderData.map((elem: any, index: number) => (
                    <div
                        key={index}
                        onContextMenu={(e) => handleRightClick(e, elem)}
                        onDoubleClick={() => { handleDoubleClick(elem, index) }}
                        className="relative flex flex-col items-center justify-center rounded-md p-2
                       hover:bg-gray-800 transition cursor-pointer"
                    >
                        <img
                            src={elem.type === "file" ? file : folder}
                            alt={elem.type}
                            className="h-16 w-16 object-contain"
                        />

                        <span className="mt-2 text-center text-[13px] text-white break-words">
                            {elem.name}
                        </span>
                    </div>
                ))}
            </div>

            {/* ✅ CONTEXT MENU */}
            {contextMenu?.visible && (
                <div
                    className="fixed z-[999] w-40 rounded-md bg-white border shadow-lg"
                    style={{
                        top: contextMenu.y,
                        left: contextMenu.x,
                    }}
                >
                    {contextMenu?.item?.type === "folder" && <Button
                        variant="outline"
                        className="w-full px-3 py-1 text-left hover:bg-gray-200 text-gray-800 text-[12px]"
                        onClick={() => {
                            setContextMenu({ ...contextMenu, visible: false });
                        }}
                    >
                        Open
                    </Button>}

                    <Button
                        variant="outline"
                        className="w-full px-3 py-1 text-left hover:bg-gray-200 text-[12px]"

                        onClick={() => {
                            setContextMenu({ ...contextMenu, visible: false });
                        }}
                    >
                        Rename
                    </Button>

                    <Button
                        variant="outline"
                        className="w-full px-3 py-1 text-left text-red-600 hover:bg-gray-200 text-[12px]"
                        onClick={() => deleteFileOrFolder(contextMenu.item.id)}
                    >
                        Delete
                    </Button>
                </div>
            )}
            {openFileOrFolderData.toggle === "file" && <FileEditor data={openFileOrFolderData?.data} setOpenFileOrFolderData={setOpenFileOrFolderData} UpdateContentDescription={UpdateContentDescription} />}
        </div>
    );
};

export default Content;
