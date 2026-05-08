import { useSelector } from "react-redux";

function SaveIndicator() {
    const { unsaved, saving } = useSelector((state) => state.gradebook);

    if (saving) {
        return <p className="text-sm text-violet-400">Saving changes...</p>;
    }

    if (unsaved) {
        return <p className="text-sm text-yellow-400">Unsaved changes</p>;
    }

    return <p className="text-sm text-emerald-400">All changes saved</p>;
}

export default SaveIndicator;
