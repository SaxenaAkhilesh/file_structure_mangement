import { useEffect, useState } from "react";
import Content from "../components/Home/Content";
import Header from "../components/Home/Header";

const Home = () => {
    const [fileFolderData, setFileFolderData] = useState([])
    const [value, setValue] = useState("")
    const [indexing, setIndexing] = useState([]);
    const [showingData, setShowingData] = useState([]);
    console.log(fileFolderData);



    // ✅ Proper frontend search (safe)
    const filteredData = value.trim()
        ? showingData?.filter((elem: { name: string }) =>
            elem.name.toLowerCase().includes(value.toLowerCase())
        )
        : showingData;


    useEffect(() => {
        if (indexing?.length === 0) return setShowingData(fileFolderData)
        const getCurrentIndexingData: any = () => {
            let copyArrayData: any[] = Array.from(fileFolderData);
            for (let i = 0; i < indexing.length; i++) {
                const getCurrentData = copyArrayData[indexing[i]];
                copyArrayData = getCurrentData.data || []
            }
            return copyArrayData
        }

        setShowingData(getCurrentIndexingData())
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [indexing, fileFolderData]);


    const backToCurrentFolderFileData = () => {
        const copyIndexingData: any[number] = Array.from(indexing);
        copyIndexingData.pop();
        setIndexing(copyIndexingData)
    }

    return (
        <>
            <Header fileFolderData={fileFolderData} setFileFolderData={setFileFolderData} value={value} setValue={setValue} indexing={indexing} backToCurrentFolderFileData={backToCurrentFolderFileData} />
            <Content fileFolderData={filteredData} setFileFolderData={setFileFolderData} indexing={indexing} setIndexing={setIndexing} />
        </>
    )
}

export default Home;