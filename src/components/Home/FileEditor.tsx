import { useEffect, useState } from "react";
import Button from "../../utlis/Button";
import Dialog from "../../utlis/Dialog";

const FileEditor = (props: any) => {
    const { data, setOpenFileOrFolderData, UpdateContentDescription } = props;
    const [description, setDescription] = useState("")


    useEffect(() => {
        setDescription(data?.notes)
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])


    return (
        <Dialog open={true}>
            <div className="flex flex-col p-8 gap-4 w-[80vw]">
                {/* Heading */}
                <div className="text-black text-[18px] font-semibold text-left">
                    Your File Content
                </div>

                <textarea
                    value={description || ""}
                    onChange={(e) => { setDescription(e.target.value) }}
                    className="
        border-2 border-blue-500
        rounded-lg
        w-full
        h-[60vh]
        p-4
        outline-none
        resize-none
      " />

                {/* Buttons */}
                <div className="flex gap-3 pt-2 justify-start">
                    <Button variant="primary" onClick={() => {
                        UpdateContentDescription(data?.id, description)
                    }}>Update Content</Button>
                    <Button
                        variant="secondary"
                        onClick={() =>
                            setOpenFileOrFolderData((prev: any) => ({
                                ...prev,
                                toggle: "",
                                data: "",
                            }))
                        }
                    >
                        Cancel
                    </Button>
                </div>
            </div>
        </Dialog>
    )
}
export default FileEditor;
