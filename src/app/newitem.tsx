import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import DateTimePicker from '@react-native-community/datetimepicker';
import { Ionicons } from '@expo/vector-icons';

import { useItems } from '../hooks/useItems';
import { newItemSchema } from '../utils/schemas';
import { Category } from '../types/item';
import { toYMD, formatDisplay, fromYMD } from '../utils/date';
import { COLORS } from '../constants/theme';

function CategoryChip({
  category,
  isSelected,
  onPress,
}: {
  category: Category;
  isSelected: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable
      style={[styles.chip, isSelected && styles.chipSelected]}
      onPress={onPress}
    >
      <Text style={[styles.chipText, isSelected && styles.chipTextSelected]}>
        {category}
      </Text>
    </Pressable>
  );
}

export default function NewItemScreen() {
  const router = useRouter();
  const { add, update, items } = useItems();


  const params = useLocalSearchParams<{
    id?: string;
    barcode?: string;
    name?: string;
    brand?: string;
  }>();

  const itemToEdit = items.find((currentItem) => currentItem.id === params.id);

  const barcode = itemToEdit?.barcode ?? params.barcode;

  const [name, setName] = useState(itemToEdit?.name ?? params.name ?? '');
  const [brand, setBrand] = useState(itemToEdit?.brand ?? params.brand ?? '');
  const [selectedCategory, setSelectedCategory] = useState<Category>(
    itemToEdit?.category ?? 'other'
  );
  const [expiryDate, setExpiryDate] = useState<Date | null>(
    itemToEdit ? fromYMD(itemToEdit.expiryDate) : null
  );

  // Screen state
  const [isDatePickerVisible, setIsDatePickerVisible] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  const handleSave = async () => {
    setFormError(null);

    // Validate the form with the Zod schema
    const validation = newItemSchema.safeParse({
      name,
      brand,
      category: selectedCategory,
      expiryDate: expiryDate ? toYMD(expiryDate) : '',
    });

    //  validation failed
    if (!validation.success) {
      const newFieldErrors: Record<string, string> = {};

      for (const issue of validation.error.issues) {
        const fieldName = String(issue.path[0]);

        // Keep only the first error per field
        if (!newFieldErrors[fieldName]) {
          newFieldErrors[fieldName] = issue.message;
        }
      }

      setFieldErrors(newFieldErrors);
      return;
    }

    setFieldErrors({});
    setIsSaving(true);

    try {
      // The cleaned values from Zod 
      const itemFields = {
        name: validation.data.name,
        brand: validation.data.brand ?? '',
        category: validation.data.category,
        expiryDate: validation.data.expiryDate,
      };

      if (itemToEdit) {
        //  update the existing item (barcode is never changed )
        await update(itemToEdit.id, itemFields);
      } else {
        // create a new item
        await add({ ...itemFields, barcode: params.barcode ?? null });
      }

      router.back();
    } catch {
      setFormError('Could not save. Check your connection and try again.');
    } finally {
      setIsSaving(false);
    }
  };

  // Called when the user picks or cancels in the date picker
  const handleDateChange = (event: { type: string }, selectedDate?: Date) => {
    setIsDatePickerVisible(false);

    // "set" means OK was pressed. 
    if (event.type === 'set' && selectedDate) {
      setExpiryDate(selectedDate);
    }
  };

  // Text that changes between add mode and edit mode
  const screenTitle = itemToEdit ? 'Edit item' : 'New item';
  const saveButtonLabel = itemToEdit ? 'Save changes' : 'Save item';

  return (
    <SafeAreaView style={styles.screen}>
      {/* Top header */}
      <View style={styles.header}>
        <Pressable style={styles.backButton} onPress={() => router.back()}>
          <Ionicons name="chevron-back" size={22} color={COLORS.title} />
        </Pressable>

        <Text style={styles.pageTitle}>{screenTitle}</Text>
      </View>

      <ScrollView
        contentContainerStyle={styles.formContent}
        keyboardShouldPersistTaps="handled"
      >
        {/* Name */}
        <Text style={styles.label}>Name</Text>
        <TextInput
          style={styles.input}
          value={name}
          onChangeText={setName}
          placeholder="e.g. Cheddar cheese"
          placeholderTextColor={COLORS.textMuted}
        />
        {fieldErrors.name && <Text style={styles.errorText}>{fieldErrors.name}</Text>}

        {/* Brand (optional) Some items might not have a brand.  */}
        <Text style={styles.label}>Brand</Text>
        <TextInput
          style={styles.input}
          value={brand}
          onChangeText={setBrand}
          placeholder="Optional"
          placeholderTextColor={COLORS.textMuted}
        />

        {/* Category ->  one itemChip per category, the selected one is highlighted */}
        <Text style={styles.label}>Category</Text>
        <View style={styles.chipRow}>
          <CategoryChip
            category="dairy"
            isSelected={selectedCategory === 'dairy'}
            onPress={() => setSelectedCategory('dairy')}
          />
          <CategoryChip
            category="drinks"
            isSelected={selectedCategory === 'drinks'}
            onPress={() => setSelectedCategory('drinks')}
          />
          <CategoryChip
            category="produce"
            isSelected={selectedCategory === 'produce'}
            onPress={() => setSelectedCategory('produce')}
          />
          <CategoryChip
            category="meat"
            isSelected={selectedCategory === 'meat'}
            onPress={() => setSelectedCategory('meat')}
          />
          <CategoryChip
            category="pantry"
            isSelected={selectedCategory === 'pantry'}
            onPress={() => setSelectedCategory('pantry')}
          />
          <CategoryChip
            category="other"
            isSelected={selectedCategory === 'other'}
            onPress={() => setSelectedCategory('other')}
          />
        </View>

        {/* Barcode: read-only, - Not removed, but planning to not add */}
        {barcode && (
          <>
            <Text style={styles.label}>Barcode</Text>
            <View style={[styles.input, styles.lockedInput]}>
              <Ionicons name="lock-closed-outline" size={20} color={COLORS.textMuted} />
              <Text style={styles.lockedText}>{barcode}</Text>
            </View>
          </>
        )}

        {/* Expiry date */}
        <Text style={styles.label}>Expiry date</Text>
        <Pressable
          style={[
            styles.input,
            styles.dateInput,
            isDatePickerVisible && styles.inputFocused,
          ]}
          onPress={() => setIsDatePickerVisible(true)}
        >
          <Ionicons name="calendar-outline" size={22} color={COLORS.title} />
          <Text style={[styles.dateText, !expiryDate && styles.datePlaceholder]}>
            {expiryDate ? formatDisplay(expiryDate) : 'Pick a date'}
          </Text>
        </Pressable>
        {fieldErrors.expiryDate && (
          <Text style={styles.errorText}>{fieldErrors.expiryDate}</Text>
        )}

        {isDatePickerVisible && (
          <DateTimePicker
            value={expiryDate ?? new Date()}
            mode="date"
            onChange={handleDateChange}
          />
        )}
      </ScrollView>

      {/* Save button*/}
      <View style={styles.footer}>
        {formError && (
          <Text style={[styles.errorText, styles.formErrorText]}>{formError}</Text>
        )}

        <Pressable
          style={[styles.saveButton, isSaving && styles.saveButtonDisabled]}
          onPress={handleSave}
          disabled={isSaving}
        >
          <Text style={styles.saveButtonText}>
            {isSaving ? 'Saving...' : saveButtonLabel}
          </Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  
  screen: {
    flex: 1,
    backgroundColor: COLORS.background,
  },


  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    paddingHorizontal: 20,
    paddingTop: 8,
  },
  backButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: COLORS.surface,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 2,
  },
  pageTitle: {
    fontSize: 28,
    fontWeight: '800',
    color: COLORS.title,
  },

  formContent: {
    padding: 20,
    paddingBottom: 40,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.textMuted,
    marginTop: 16,
    marginBottom: 6,
  },
  input: {
    height: 56,
    borderRadius: 20,
    backgroundColor: COLORS.surface,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    paddingHorizontal: 18,
    fontSize: 17,
    color: COLORS.title,
  },
  inputFocused: {
    borderColor: COLORS.brandGreen,
    borderWidth: 2,
  },


  chipRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  chip: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 999,
    backgroundColor: COLORS.surface,
    borderWidth: 1.5,
    borderColor: COLORS.border,
  },
  chipSelected: {
    backgroundColor: COLORS.brandGreen,
    borderColor: COLORS.brandGreen,
  },
  chipText: {
    fontSize: 15,
    color: COLORS.title,
    textTransform: 'capitalize',
  },
  chipTextSelected: {
    color: COLORS.surface,
    fontWeight: '600',
  },

  lockedInput: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: COLORS.locked,
  },
  lockedText: {
    fontSize: 17,
    color: COLORS.textMuted,
  },


  dateInput: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  dateText: {
    fontSize: 17,
    color: COLORS.title,
  },
  datePlaceholder: {
    color: COLORS.textMuted,
  },


  errorText: {
    color: COLORS.danger,
    fontSize: 13,
    marginTop: 6,
  },
  formErrorText: {
    textAlign: 'center',
  },


  footer: {
    padding: 20,
  },
  saveButton: {
    height: 56,
    borderRadius: 24,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  saveButtonDisabled: {
    opacity: 0.6,
  },
  saveButtonText: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.title,
  },
});