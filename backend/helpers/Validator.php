<?php

namespace Helpers;

class Validator {
    public static function validate($data, $rules) {
        $errors = [];
        foreach ($rules as $field => $fieldRules) {
            $rulesArray = explode('|', $fieldRules);
            $value = $data[$field] ?? null;

            foreach ($rulesArray as $rule) {
                if ($rule === 'required' && (is_null($value) || $value === '')) {
                    $errors[$field] = "O campo $field é obrigatório.";
                    break;
                }

                if ($value) {
                    if ($rule === 'email' && !filter_var($value, FILTER_VALIDATE_EMAIL)) {
                        $errors[$field] = "O campo $field deve ser um e-mail válido.";
                    }

                    if (str_starts_with($rule, 'min:')) {
                        $min = (int) substr($rule, 4);
                        if (strlen($value) < $min) {
                            $errors[$field] = "O campo $field deve ter pelo menos $min caracteres.";
                        }
                    }

                    if ($rule === 'numeric' && !is_numeric($value)) {
                        $errors[$field] = "O campo $field deve ser numérico.";
                    }
                }
            }
        }
        return $errors;
    }
}
