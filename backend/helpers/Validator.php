<?php

namespace Helpers;

class Validator {
    public static function validate($data, $rules) {
        $errors = [];
        foreach ($rules as $field => $rule) {
            if ($rule === 'required' && (!isset($data[$field]) || empty($data[$field]))) {
                $errors[$field] = "The $field field is required.";
            }
        }
        return $errors;
    }
}
