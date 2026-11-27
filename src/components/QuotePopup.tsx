"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Loader2, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { useFirestore, useAuth, useUser } from "@/firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { signInAnonymously } from "firebase/auth";
import { appendToGoogleSheet } from "@/app/actions/google-sheets";
import { format } from "date-fns";

const formSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Invalid email address"),
  phone: z.string().min(10, "Valid phone number is required"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

interface QuotePopupProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  productName: string;
}

export function QuotePopup({ isOpen, onOpenChange, productName }: QuotePopupProps) {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const db = useFirestore();
  const auth = useAuth();
  const { user } = useUser();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      message: `I am interested in the ${productName}. Please provide a quote with lead times and technical specifications.`,
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsSubmitting(true);
    try {
      // Generate precise submission timestamp
      const submissionTime = format(new Date(), "dd-MMM-yyyy hh:mm a");

      // Firestore rules require a signed-in (anonymous is fine) user to create submissions.
      if (!user) {
        await signInAnonymously(auth);
      }

      // Saved with the contact-form enquiries so quote requests show in the admin notifications.
      const firestorePromise = addDoc(collection(db, "contactSubmissions"), {
        metadata: {
          name: values.name,
          email: values.email,
          phone: values.phone,
          message: values.message,
          product: productName,
        },
        submittedAt: serverTimestamp(),
        formattedTimestamp: submissionTime,
        status: "New",
        type: "Quote Request",
      }).catch((error) => {
        console.error("Firestore backup failed:", error);
      });

      // Explicitly directing to the Request_quote tab with corrected "Product" key
      const result = await appendToGoogleSheet({
        "Full Name": values.name,
        "Email Address": values.email,
        "Phone Number": values.phone,
        "Your Message": values.message,
        "Product": productName,
        "Timestamp": submissionTime,
      }, "Request_quote");

      if (!result.success) throw new Error(result.error);

      await firestorePromise;

      toast({
        title: "Quote Request Sent",
        description: "We have received your request and will get back to you shortly with detailed pricing.",
      });
      onOpenChange(false);
      form.reset();
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Error",
        description: error.message || "Failed to send request. Please try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px] rounded-2xl md:rounded-3xl border-none shadow-2xl">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-primary">Request a Quote</DialogTitle>
          <DialogDescription className="text-[#000000]">
            Submit your details for <span className="font-bold text-secondary">{productName}</span> and our team will prepare a custom proposal.
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5 pt-4">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="font-bold text-primary">Full Name</FormLabel>
                  <FormControl>
                    <Input placeholder="John Doe" {...field} className="h-12 bg-background border-none focus-visible:ring-secondary" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="font-bold text-primary">Email Address</FormLabel>
                    <FormControl>
                      <Input placeholder="john@example.com" type="email" {...field} className="h-12 bg-background border-none focus-visible:ring-secondary" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="phone"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="font-bold text-primary">Phone Number</FormLabel>
                    <FormControl>
                      <Input placeholder="91-00000-00000" {...field} className="h-12 bg-background border-none focus-visible:ring-secondary" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <FormField
              control={form.control}
              name="message"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="font-bold text-primary">Your Message</FormLabel>
                  <FormControl>
                    <Textarea 
                      placeholder="Specify size, material requirements, or project details..." 
                      className="min-h-[120px] resize-none bg-background border-none focus-visible:ring-secondary"
                      {...field} 
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" className="w-full h-14 text-lg font-bold rounded-xl" variant="secondary" disabled={isSubmitting}>
              {isSubmitting ? (
                <>
                  <Loader2 className="mr-2 animate-spin size-5" />
                  Processing...
                </>
              ) : (
                <>
                  Send Request
                  <Send className="ml-2 size-5" />
                </>
              )}
            </Button>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
