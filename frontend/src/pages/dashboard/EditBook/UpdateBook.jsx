import React, { useEffect, useState } from "react";
import InputField from "../addBook/InputField";
import SelectField from "../addBook/SelectField";
import { useForm } from "react-hook-form";
import { useParams } from "react-router-dom";
import { useFetchBookByIdQuery, useUpdateBookMutation } from "../../../redux/features/books/booksApi";
import { getImgUrl } from "../../../utils/getImgUrl";
import Loading from "../../../components/Loading";
import Swal from "sweetalert2";
import { FiSave, FiUpload, FiBookOpen } from "react-icons/fi";

const categories = ["business", "technology", "fiction", "horror", "adventure", "islamic"];

const UpdateBook = () => {
    const { id } = useParams();
    const { data: bookData, isLoading, isError, refetch } = useFetchBookByIdQuery(id);
    const [updateBook, { isLoading: updating }] = useUpdateBookMutation();
    const { register, handleSubmit, setValue } = useForm();
    const [imagePreview, setImagePreview] = useState("");

    useEffect(() => {
        if (bookData) {
            setValue('title', bookData.title);
            setValue('description', bookData.description);
            setValue('category', bookData?.category);
            setValue('trending', bookData.trending);
            setValue('oldPrice', bookData.oldPrice);
            setValue('newPrice', bookData.newPrice);
            setImagePreview(getImgUrl(bookData.coverImage));
        }
    }, [bookData, setValue]);

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = () => setImagePreview(reader.result);
            reader.readAsDataURL(file);
        }
    };

    const onSubmit = async (data) => {
        const updateBookData = {
            title: data.title,
            description: data.description,
            category: data.category,
            trending: !!data.trending,
            oldPrice: Number(data.oldPrice),
            newPrice: Number(data.newPrice),
            coverImage: imagePreview || bookData.coverImage,
        };
        try {
            await updateBook({ id, ...updateBookData }).unwrap();
            Swal.fire({
                title: "Book Updated!",
                text: "Your book has been updated successfully.",
                icon: "success",
                confirmButtonColor: "#F59E0B",
                confirmButtonText: "OK",
            });
            await refetch();
        } catch (err) {
            console.log("Failed to update book.");
            Swal.fire({
                icon: "error",
                title: "Failed",
                text: "Failed to update book.",
            });
        }
    };

    if (isLoading) return <Loading />;
    if (isError) return <div className="text-center py-20 text-gray-500">Error fetching book data</div>;

    return (
        <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-soft p-6 sm:p-8">
            <div className="flex items-center gap-3 mb-6">
                <span className="grid place-items-center size-11 rounded-xl bg-primary/10 text-primary">
                    <FiBookOpen className="size-6" />
                </span>
                <div>
                    <h2 className="font-heading text-xl font-bold text-secondary">Update Book</h2>
                    <p className="text-sm text-gray-500">Edit the details of this book</p>
                </div>
            </div>

            <form onSubmit={handleSubmit(onSubmit)}>
                <InputField
                    label="Title"
                    name="title"
                    placeholder="Enter book title"
                    register={register}
                />

                <InputField
                    label="Description"
                    name="description"
                    placeholder="Enter book description"
                    type="textarea"
                    register={register}
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <SelectField
                        label="Category"
                        name="category"
                        options={[
                            { value: '', label: 'Choose a category' },
                            ...categories.map((cat) => ({ value: cat, label: cat.charAt(0).toUpperCase() + cat.slice(1) })),
                        ]}
                        register={register}
                    />

                    <div className="mb-4 flex items-end pb-1">
                        <label className="inline-flex items-center gap-2 cursor-pointer">
                            <input
                                type="checkbox"
                                {...register('trending')}
                                className="size-4 accent-[#F59E0B]"
                            />
                            <span className="text-sm font-semibold text-gray-700">Mark as Trending</span>
                        </label>
                    </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <InputField
                        label="Old Price ($)"
                        name="oldPrice"
                        type="number"
                        placeholder="29.99"
                        register={register}
                    />
                    <InputField
                        label="New Price ($)"
                        name="newPrice"
                        type="number"
                        placeholder="19.99"
                        register={register}
                    />
                </div>

                {/* Cover image */}
                <div className="mb-6">
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Cover Image</label>
                    <div className="flex items-center gap-4">
                        <label className="flex flex-col items-center justify-center w-40 h-48 rounded-xl border-2 border-dashed border-gray-300 cursor-pointer hover:border-primary transition overflow-hidden bg-cream">
                            {imagePreview ? (
                                <img src={imagePreview} alt="Cover preview" className="h-full w-full object-cover" />
                            ) : (
                                <div className="text-center text-gray-400 px-3">
                                    <FiUpload className="size-6 mx-auto mb-2" />
                                    <p className="text-xs">Upload cover</p>
                                </div>
                            )}
                            <input type="file" accept="image/*" onChange={handleFileChange} className="hidden" />
                        </label>
                        <p className="text-sm text-gray-500">
                            Click the image to upload a new cover.<br />
                            Leave as is to keep the current cover.
                        </p>
                    </div>
                </div>

                <button
                    type="submit"
                    disabled={updating}
                    className="btn-primary w-full !py-3.5 disabled:opacity-50"
                >
                    <FiSave />
                    {updating ? "Updating..." : "Update Book"}
                </button>
            </form>
        </div>
    );
};

export default UpdateBook;
