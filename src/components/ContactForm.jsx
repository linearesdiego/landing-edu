import React, { useEffect, useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { AnimatePresence, motion } from 'framer-motion';
import { Building2, Landmark, Send, Loader2 } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { useToast } from '@/hooks/use-toast';
import { useLanguage } from '@/contexts/LanguageContext.jsx';
import { modules } from '@/data/modules.js';
import { GlowButton } from '@/components/motion/ui.jsx';
import { EASE_OUT } from '@/components/motion/primitives.jsx';
import { cn } from '@/lib/utils';

/* Campos como renglones del cuaderno: se escriben sobre la línea */
const fieldClass =
  'h-11 rounded-none border-0 border-b-2 border-zinc-400 bg-transparent px-1 text-base text-[#22408f] font-bold shadow-none transition-colors placeholder:font-normal placeholder:text-zinc-500 focus-visible:border-brand focus-visible:ring-0 focus:ring-0 focus:border-brand md:text-lg';

function Field({ label, htmlFor, error, errorText, children, className }) {
  return (
    <div className={cn('space-y-1', className)}>
      <Label htmlFor={htmlFor} className="text-base font-bold text-zinc-900">{label}</Label>
      {children}
      <AnimatePresence>
        {error && (
          <motion.p
            initial={{ opacity: 0, y: -4, height: 0 }}
            animate={{ opacity: 1, y: 0, height: 'auto' }}
            exit={{ opacity: 0, y: -4, height: 0 }}
            className="text-sm font-bold text-destructive"
          >
            {errorText}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}

const swap = {
  initial: { opacity: 0, height: 0, filter: 'blur(6px)' },
  animate: { opacity: 1, height: 'auto', filter: 'blur(0px)' },
  exit: { opacity: 0, height: 0, filter: 'blur(6px)' },
  transition: { duration: 0.45, ease: EASE_OUT },
};

export function ContactForm({ defaultSegment = 'b2b', onSegmentChange }) {
  const { language, t } = useLanguage();
  const { toast } = useToast();
  const [segment, setSegment] = useState(defaultSegment);

  useEffect(() => {
    setSegment(defaultSegment);
  }, [defaultSegment]);
  useEffect(() => {
    onSegmentChange?.(segment);
  }, [segment, onSegmentChange]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { register, handleSubmit, control, formState: { errors }, reset } = useForm();
  const required = language === 'es' ? 'Este campo es requerido' : 'This field is required';

  const onSubmit = async (data) => {
    setIsSubmitting(true);
    try {
      const formData = { ...data, segment, timestamp: new Date().toISOString() };
      const existingSubmissions = JSON.parse(localStorage.getItem('nodos-contact-submissions') || '[]');
      existingSubmissions.push(formData);
      localStorage.setItem('nodos-contact-submissions', JSON.stringify(existingSubmissions));

      toast({ title: language === 'es' ? 'Solicitud enviada' : 'Request submitted', description: t.contact.successMessage });
      reset();
      setSegment(defaultSegment);
    } catch (error) {
      toast({ title: 'Error', description: t.contact.errorMessage, variant: 'destructive' });
    } finally {
      setIsSubmitting(false);
    }
  };

  const segments = [
    { id: 'b2b', label: t.contact.segmentB2B, icon: Building2 },
    { id: 'b2g', label: t.contact.segmentB2G, icon: Landmark },
  ];

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div className="space-y-3">
        <Label className="text-lg font-bold text-zinc-900">{t.contact.segmentQuestion}</Label>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {segments.map(({ id, label, icon: Icon }) => {
            const active = segment === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => setSegment(id)}
                aria-pressed={active}
                className={cn(
                  'flex items-center gap-3 rounded-[6px] border-2 px-4 py-3.5 text-left text-base font-bold leading-snug transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900',
                  active ? cn('text-white', id === 'b2g' ? 'border-gov bg-gov' : 'border-brand bg-brand') : 'border-zinc-300 bg-white text-zinc-700 hover:border-zinc-500',
                )}
              >
                <Icon aria-hidden className="h-6 w-6 shrink-0" />
                {label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <Field label={t.contact.nameLabel} htmlFor="name" error={errors.name} errorText={required}>
          <Input id="name" placeholder={t.contact.namePlaceholder} {...register('name', { required: true })} className={fieldClass} />
        </Field>
        <Field label={t.contact.emailLabel} htmlFor="email" error={errors.email} errorText={required}>
          <Input id="email" type="email" placeholder={t.contact.emailPlaceholder} {...register('email', { required: true })} className={fieldClass} />
        </Field>
      </div>

      <Field label={t.contact.phoneLabel} htmlFor="phone" error={errors.phone} errorText={required}>
        <Input id="phone" type="tel" placeholder={t.contact.phonePlaceholder} {...register('phone', { required: true })} className={fieldClass} />
      </Field>

      <AnimatePresence mode="wait" initial={false}>
        {segment === 'b2b' ? (
          <motion.div key="b2b" {...swap} className="-mx-1 space-y-6 overflow-hidden px-1">
            <Field label={t.contact.institutionLabel} htmlFor="institution" error={errors.institution} errorText={required}>
              <Input id="institution" placeholder={t.contact.institutionPlaceholder} {...register('institution', { required: true, shouldUnregister: true })} className={fieldClass} />
            </Field>
            <Field label={t.contact.studentsLabel} htmlFor="students" error={errors.students} errorText={required}>
              <Input id="students" type="number" placeholder={t.contact.studentsPlaceholder} {...register('students', { required: true, shouldUnregister: true })} className={fieldClass} />
            </Field>
            <div className="space-y-3">
              <Label className="text-base font-bold text-zinc-900">{t.contact.modulesLabel}</Label>
              <div className="grid grid-cols-1 gap-2 md:grid-cols-2">
                {modules.map((module) => (
                  <Controller
                    key={module.id}
                    name={`modules.${module.id}`}
                    control={control}
                    defaultValue={false}
                    shouldUnregister
                    render={({ field }) => (
                      <label
                        htmlFor={module.id}
                        className={cn(
                          'flex min-h-11 cursor-pointer items-center gap-3 rounded-[6px] px-2 py-1.5 text-base transition-colors',
                          field.value ? 'bg-[#ffe27a]/60 font-bold text-zinc-900' : 'text-zinc-800 hover:bg-zinc-100',
                        )}
                      >
                        <Checkbox className="h-5 w-5 rounded-[4px] border-2 border-zinc-500 shadow-none data-[state=checked]:border-brand" id={module.id} checked={field.value} onCheckedChange={(v) => field.onChange(v === true)} />
                        {module.title[language]}
                      </label>
                    )}
                  />
                ))}
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div key="b2g" {...swap} className="-mx-1 space-y-6 overflow-hidden px-1">
            <Field label={t.contact.ministryLabel} htmlFor="ministry" error={errors.ministry} errorText={required}>
              <Input id="ministry" placeholder={t.contact.ministryPlaceholder} {...register('ministry', { required: true, shouldUnregister: true })} className={fieldClass} />
            </Field>
            <Field label={t.contact.institutionsCountLabel} htmlFor="institutionsCount" error={errors.institutionsCount} errorText={required}>
              <Input id="institutionsCount" type="number" placeholder={t.contact.institutionsCountPlaceholder} {...register('institutionsCount', { required: true, shouldUnregister: true })} className={fieldClass} />
            </Field>
            <Field label={t.contact.budgetLabel} error={errors.budget} errorText={required}>
              <Controller
                name="budget"
                control={control}
                rules={{ required: true }}
                shouldUnregister
                render={({ field }) => (
                  <Select value={field.value} onValueChange={field.onChange}>
                    <SelectTrigger className={fieldClass}>
                      <SelectValue placeholder={t.contact.budgetPlaceholder} />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="under-50k">{language === 'es' ? 'Menos de $50,000 USD' : 'Under $50,000 USD'}</SelectItem>
                      <SelectItem value="50k-100k">$50,000 - $100,000 USD</SelectItem>
                      <SelectItem value="100k-250k">$100,000 - $250,000 USD</SelectItem>
                      <SelectItem value="250k-500k">$250,000 - $500,000 USD</SelectItem>
                      <SelectItem value="over-500k">{language === 'es' ? 'Más de $500,000 USD' : 'Over $500,000 USD'}</SelectItem>
                    </SelectContent>
                  </Select>
                )}
              />
            </Field>
          </motion.div>
        )}
      </AnimatePresence>

      <Field label={t.contact.messageLabel} htmlFor="message">
        <Textarea id="message" placeholder={t.contact.messagePlaceholder} rows={4} {...register('message')} className={cn(fieldClass, 'h-auto resize-none border-b-0 bg-[linear-gradient(transparent_38px,#a1a1aa_38px)] bg-[length:100%_40px] bg-local py-0 leading-[40px] md:leading-[40px]')} />
      </Field>

      <GlowButton type="submit" size="lg" tone={segment === 'b2g' ? 'gov' : 'brand'} arrow={false} magnetic={false} disabled={isSubmitting} className="!w-full">
        {isSubmitting ? <Loader2 className="h-5 w-5 animate-spin" /> : <Send className="h-5 w-5" />}
        {isSubmitting ? t.contact.submitting : t.contact.submitButton}
      </GlowButton>
    </form>
  );
}
