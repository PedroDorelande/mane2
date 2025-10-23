import React, { forwardRef, useMemo, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { BottomSheetModal, BottomSheetBackdrop } from '@gorhom/bottom-sheet';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { COLORS, SIZES, SHADOWS, SPACING } from '../constants/theme';

const INCIDENT_CATEGORIES = [
  {
    id: 'assault',
    label: 'Assalto',
    icon: 'knife',
    color: COLORS.danger,
  },
  {
    id: 'suspicious',
    label: 'Atividade Suspeita',
    icon: 'eye-outline',
    color: COLORS.warning,
  },
  {
    id: 'vandalism',
    label: 'Vandalismo',
    icon: 'spray-bottle',
    color: COLORS.warning,
  },
  {
    id: 'lighting',
    label: 'Área Mal Iluminada',
    icon: 'lightbulb-off-outline',
    color: COLORS.textSecondary,
  },
];

const CategoryButton = ({ category, isSelected, onPress }) => (
  <TouchableOpacity
    style={[
      styles.categoryButton,
      isSelected && { backgroundColor: category.color, borderColor: category.color },
    ]}
    onPress={() => onPress(category.id)}
    activeOpacity={0.7}
  >
    <Icon
      name={category.icon}
      size={SIZES.iconLarge}
      color={isSelected ? COLORS.white : category.color}
    />
    <Text style={[
      styles.categoryLabel,
      isSelected && { color: COLORS.white },
    ]}>
      {category.label}
    </Text>
  </TouchableOpacity>
);

const ReportModal = forwardRef((props, ref) => {
  const snapPoints = useMemo(() => ['75%', '90%'], []);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [description, setDescription] = useState('');

  const renderBackdrop = (props) => (
    <BottomSheetBackdrop
      {...props}
      disappearsOnIndex={-1}
      appearsOnIndex={0}
      opacity={0.5}
    />
  );

  const handleSubmit = () => {
    if (!selectedCategory) {
      alert('Por favor, selecione uma categoria');
      return;
    }

    console.log('Submitting report:', {
      category: selectedCategory,
      description,
    });

    // TODO: Implementar envio do reporte

    // Reset form
    setSelectedCategory(null);
    setDescription('');
    ref.current?.dismiss();
  };

  const handleAddMedia = () => {
    console.log('Add media pressed');
    // TODO: Implementar seleção de foto/vídeo
  };

  return (
    <BottomSheetModal
      ref={ref}
      index={0}
      snapPoints={snapPoints}
      backdropComponent={renderBackdrop}
      backgroundStyle={styles.bottomSheetBackground}
      handleIndicatorStyle={styles.handleIndicator}
    >
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        {/* Title */}
        <View style={styles.header}>
          <Icon name="alert-circle" size={SIZES.iconLarge} color={COLORS.primary} />
          <Text style={styles.title}>Reportar Incidente</Text>
        </View>

        {/* Category Selection */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Categoria</Text>
          <View style={styles.categoriesGrid}>
            {INCIDENT_CATEGORIES.map((category) => (
              <CategoryButton
                key={category.id}
                category={category}
                isSelected={selectedCategory === category.id}
                onPress={setSelectedCategory}
              />
            ))}
          </View>
        </View>

        {/* Description */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Descrição</Text>
          <TextInput
            style={styles.descriptionInput}
            placeholder="Descreva o incidente..."
            placeholderTextColor={COLORS.textSecondary}
            multiline
            numberOfLines={4}
            value={description}
            onChangeText={setDescription}
            textAlignVertical="top"
          />
        </View>

        {/* Add Media */}
        <TouchableOpacity style={styles.mediaButton} onPress={handleAddMedia}>
          <Icon name="camera-plus" size={SIZES.icon} color={COLORS.secondary} />
          <Text style={styles.mediaButtonText}>Adicionar Foto/Vídeo</Text>
        </TouchableOpacity>

        {/* Submit Button */}
        <TouchableOpacity
          style={[
            styles.submitButton,
            !selectedCategory && styles.submitButtonDisabled,
          ]}
          onPress={handleSubmit}
          disabled={!selectedCategory}
          activeOpacity={0.8}
        >
          <Text style={styles.submitButtonText}>Enviar Relato</Text>
        </TouchableOpacity>
      </ScrollView>
    </BottomSheetModal>
  );
});

const styles = StyleSheet.create({
  bottomSheetBackground: {
    backgroundColor: COLORS.white,
    borderTopLeftRadius: SIZES.radiusLarge,
    borderTopRightRadius: SIZES.radiusLarge,
  },
  handleIndicator: {
    backgroundColor: COLORS.surfaceDark,
    width: 40,
  },
  container: {
    flex: 1,
    paddingHorizontal: SPACING.md,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
    marginBottom: SPACING.lg,
  },
  title: {
    fontSize: SIZES.h3,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  section: {
    marginBottom: SPACING.lg,
  },
  sectionTitle: {
    fontSize: SIZES.body,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: SPACING.sm,
  },
  categoriesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.sm,
  },
  categoryButton: {
    width: '48%',
    aspectRatio: 1.5,
    borderRadius: SIZES.radius,
    borderWidth: 2,
    borderColor: COLORS.surfaceDark,
    backgroundColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
    padding: SPACING.sm,
    gap: SPACING.xs,
  },
  categoryLabel: {
    fontSize: SIZES.caption,
    fontWeight: '600',
    color: COLORS.text,
    textAlign: 'center',
  },
  descriptionInput: {
    borderWidth: 1,
    borderColor: COLORS.surfaceDark,
    borderRadius: SIZES.radius,
    padding: SPACING.md,
    fontSize: SIZES.body,
    color: COLORS.text,
    minHeight: 100,
  },
  mediaButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: SPACING.sm,
    padding: SPACING.md,
    borderRadius: SIZES.radius,
    borderWidth: 2,
    borderColor: COLORS.secondary,
    borderStyle: 'dashed',
    marginBottom: SPACING.lg,
  },
  mediaButtonText: {
    fontSize: SIZES.body,
    fontWeight: '600',
    color: COLORS.secondary,
  },
  submitButton: {
    backgroundColor: COLORS.primary,
    borderRadius: SIZES.radius,
    paddingVertical: SPACING.md,
    alignItems: 'center',
    marginBottom: SPACING.xl,
    ...SHADOWS.medium,
  },
  submitButtonDisabled: {
    backgroundColor: COLORS.surfaceDark,
  },
  submitButtonText: {
    fontSize: SIZES.body,
    fontWeight: 'bold',
    color: COLORS.white,
  },
});

export default ReportModal;
