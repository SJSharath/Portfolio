import { useEffect, useRef } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { motion } from "framer-motion";
import { gsap } from "gsap";
import { Mail, Github, Linkedin, Code2, Send } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const formSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Invalid email address"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

export default function Contact() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();
  
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      message: "",
    },
  });

  useEffect(() => {
    if (!containerRef.current) return;
    
    gsap.fromTo(
      ".contact-heading",
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 80%",
        }
      }
    );
  }, []);

  const onSubmit = (values: z.infer<typeof formSchema>) => {
    console.log(values);
    toast({
      title: "Message sent!",
      description: "Thanks for reaching out. I'll get back to you soon.",
    });
    form.reset();
  };

  return (
    <section id="contact" className="py-24 md:py-32 relative" ref={containerRef}>
      <div className="container mx-auto px-6 md:px-12">
        <div className="mb-16">
          <h2 className="contact-heading text-sm font-mono text-gold tracking-widest uppercase mb-4">09. Get in Touch</h2>
          <h3 className="contact-heading text-3xl md:text-5xl font-bold text-foreground">
            Let's build something <span className="text-purple italic font-serif">great</span>.
          </h3>
        </div>

        <div className="grid md:grid-cols-2 gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <p className="text-lg text-muted mb-10 leading-relaxed">
              I'm currently looking for new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!
            </p>
            
            <div className="space-y-6">
              <a href="mailto:cherryreddy1th@gmail.com" className="flex items-center gap-4 text-muted hover:text-foreground transition-colors group">
                <div className="w-12 h-12 bg-surface border border-border rounded-full flex items-center justify-center group-hover:border-purple/50 group-hover:bg-purple/10 transition-colors">
                  <Mail className="w-5 h-5" />
                </div>
                <span className="text-lg">cherryreddy1th@gmail.com</span>
              </a>
              <a href="https://github.com/SJSharath" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 text-muted hover:text-foreground transition-colors group">
                <div className="w-12 h-12 bg-surface border border-border rounded-full flex items-center justify-center group-hover:border-purple/50 group-hover:bg-purple/10 transition-colors">
                  <Github className="w-5 h-5" />
                </div>
                <span className="text-lg">github.com/SJSharath</span>
              </a>
              <a href="https://www.linkedin.com/in/sharath-chandra-reddy-b4231a2a8/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 text-muted hover:text-foreground transition-colors group">
                <div className="w-12 h-12 bg-surface border border-border rounded-full flex items-center justify-center group-hover:border-purple/50 group-hover:bg-purple/10 transition-colors">
                  <Linkedin className="w-5 h-5" />
                </div>
                <span className="text-lg">LinkedIn Profile</span>
              </a>
              <a href="https://leetcode.com/u/SharathchandrareddySJ/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 text-muted hover:text-foreground transition-colors group">
                <div className="w-12 h-12 bg-surface border border-border rounded-full flex items-center justify-center group-hover:border-purple/50 group-hover:bg-purple/10 transition-colors">
                  <Code2 className="w-5 h-5" />
                </div>
                <span className="text-lg">LeetCode Profile</span>
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium mb-2">Name</label>
                <input
                  id="name"
                  {...form.register("name")}
                  className="w-full px-4 py-3 bg-surface border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-purple/50 transition-all"
                  placeholder="John Doe"
                />
                {form.formState.errors.name && (
                  <p className="mt-1 text-sm text-red-500">{form.formState.errors.name.message}</p>
                )}
              </div>
              
              <div>
                <label htmlFor="email" className="block text-sm font-medium mb-2">Email</label>
                <input
                  id="email"
                  type="email"
                  {...form.register("email")}
                  className="w-full px-4 py-3 bg-surface border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-purple/50 transition-all"
                  placeholder="john@example.com"
                />
                {form.formState.errors.email && (
                  <p className="mt-1 text-sm text-red-500">{form.formState.errors.email.message}</p>
                )}
              </div>
              
              <div>
                <label htmlFor="message" className="block text-sm font-medium mb-2">Message</label>
                <textarea
                  id="message"
                  rows={5}
                  {...form.register("message")}
                  className="w-full px-4 py-3 bg-surface border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-purple/50 transition-all resize-none"
                  placeholder="Your message here..."
                />
                {form.formState.errors.message && (
                  <p className="mt-1 text-sm text-red-500">{form.formState.errors.message.message}</p>
                )}
              </div>
              
              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 py-4 bg-foreground text-background font-medium rounded-xl hover:scale-[1.02] transition-transform"
              >
                Send Message <Send className="w-4 h-4" />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
