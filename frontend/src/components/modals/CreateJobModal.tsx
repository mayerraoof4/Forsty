import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { X, Plus } from "lucide-react";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Textarea } from "../../components/ui/textarea";
import client from "../../api/client";

const createJobSchema = z.object({
    title: z.string().min(3, "Title must be at least 3 characters"),
    description: z.string().min(20, "Description must be at least 20 characters"),
    requirements: z.string().min(10, "Requirements must be at least 10 characters"),
    location: z.string().min(2, "Location is required"),
    salary_range: z.string().min(3, "Salary range is required"),
});

type CreateJobFormValues = z.infer<typeof createJobSchema>;

interface CreateJobModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSuccess: () => void;
}

export const CreateJobModal = ({ isOpen, onClose, onSuccess }: CreateJobModalProps) => {
    const [isSubmitting, setIsSubmitting] = useState(false);

    const {
        register,
        handleSubmit,
        formState: { errors },
        reset,
    } = useForm<CreateJobFormValues>({
        resolver: zodResolver(createJobSchema),
    });

    const onSubmit = async (data: CreateJobFormValues) => {
        setIsSubmitting(true);
        try {
            await client.post("/jobs", data);
            alert("Job created successfully!");
            reset();
            onSuccess();
            onClose();
        } catch (error) {
            console.error("Failed to create job", error);
            alert("Failed to create job. Please try again.");
        } finally {
            setIsSubmitting(false);
        }
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
            <div className="bg-background rounded-lg shadow-lg w-full max-w-2xl max-h-[90vh] overflow-y-auto m-4">
                <div className="flex items-center justify-between p-6 border-b">
                    <div>
                        <h2 className="text-2xl font-bold">Create New Job</h2>
                        <p className="text-sm text-muted-foreground">Post a new job opening for applicants</p>
                    </div>
                    <Button variant="ghost" size="icon" onClick={onClose}>
                        <X className="h-5 w-5" />
                    </Button>
                </div>

                <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-6">
                    <div className="space-y-2">
                        <label className="text-sm font-medium">Job Title *</label>
                        <Input
                            {...register("title")}
                            placeholder="e.g., Senior Frontend Engineer"
                        />
                        {errors.title && (
                            <p className="text-sm text-red-500">{errors.title.message}</p>
                        )}
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium">Location *</label>
                        <Input
                            {...register("location")}
                            placeholder="e.g., Remote, San Francisco, CA"
                        />
                        {errors.location && (
                            <p className="text-sm text-red-500">{errors.location.message}</p>
                        )}
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium">Salary Range *</label>
                        <Input
                            {...register("salary_range")}
                            placeholder="e.g., $120k - $160k"
                        />
                        {errors.salary_range && (
                            <p className="text-sm text-red-500">{errors.salary_range.message}</p>
                        )}
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium">Job Description *</label>
                        <Textarea
                            {...register("description")}
                            placeholder="Describe the role, responsibilities, and what makes this position exciting..."
                            className="min-h-[120px]"
                        />
                        {errors.description && (
                            <p className="text-sm text-red-500">{errors.description.message}</p>
                        )}
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium">Requirements *</label>
                        <Textarea
                            {...register("requirements")}
                            placeholder="List the required skills, experience, and qualifications..."
                            className="min-h-[100px]"
                        />
                        {errors.requirements && (
                            <p className="text-sm text-red-500">{errors.requirements.message}</p>
                        )}
                    </div>

                    <div className="flex justify-end gap-3 pt-4 border-t">
                        <Button type="button" variant="outline" onClick={onClose}>
                            Cancel
                        </Button>
                        <Button type="submit" disabled={isSubmitting}>
                            <Plus className="h-4 w-4 mr-2" />
                            {isSubmitting ? "Creating..." : "Create Job"}
                        </Button>
                    </div>
                </form>
            </div>
        </div>
    );
};
