# ER図

```mermaid
erDiagram
    EMPLOYEE_MST {
        varchar(10) emp_id PK "社員ID"
        char(5) team_id FK "チームID"
        char(1) role_id FK "役職ID"
        varchar(20) tel "電話番号"
        varchar(255) email "メールアドレス"
        varchar(20) last_name "姓"
        varchar(20) first_name "名"
        varchar(40) last_name_kana "姓カナ"
        varchar(40) first_name_kana "名カナ"
        date birthday "生年月日"
        date hire_date "入社日"
        date retire_date "退職日"
        char(1) employment_status "雇用状態"
        timestamp created_at "作成日時"
        timestamp updated_at "更新日時"
    }

    TEAM_MST {
        char(5) team_id PK "チームID"
        varchar(20) team_name "チーム名"
        char(1) unit_no "ユニット番号"
    }

    ROLE_MST {
        char(1) role_id PK "役職ID"
        varchar(10) role_name "役職名"
    }

    EMPLOYEE_AUTH {
        varchar(10) emp_id PK, FK "社員ID"
        varchar(255) password_hash "パスワードハッシュ"
        timestamp created_at "作成日時"
        timestamp updated_at "更新日時"
    }

    DAILY_REPORT {
        integer daily_report_id PK "日報ID"
        varchar(10) emp_id FK "社員ID"
        varchar(10) sales_emp_id FK "営業担当社員ID"
        date report_date "報告対象日"
        boolean is_min_work_hours "最低稼働時間判定"
        text min_work_hours_reason "最低稼働時間未達理由"
        timestamp scheduled_start_at "定時開始日時"
        timestamp scheduled_end_at "定時終了日時"
        timestamp actual_start_at "実績開始日時"
        timestamp actual_end_at "実績終了日時"
        text report_content "日報内容"
        char(1) progress_status "進捗状況"
        char(1) health_status "健康状態"
        char(1) relationship_status "人間関係"
        text failure_feedback "失敗・反省点"
        text impression "所感"
        timestamp created_at "作成日時"
        timestamp updated_at "更新日時"
    }

    WEEKLY_REPORT {
        integer weekly_report_id PK "週報ID"
        varchar(10) emp_id FK "社員ID"
        date week_start_date "週開始日"
        date week_end_date "週終了日"
        varchar(10) sales_emp_id FK "営業担当社員ID"
        varchar(10) team_ld_emp_id FK "チームリーダー社員ID"
        varchar(20) client "顧客名"
        varchar(20) prime_contractor "元請会社名"
        varchar(50) workplace_address "勤務地住所"
        numeric(5,2) average_overtime_hours "平均残業時間"
        text work_content "作業内容"
        boolean is_min_work_hours "最低稼働時間判定"
        text min_work_hours_reason "最低稼働時間未達理由"
        char(1) progress_status "進捗状況"
        char(1) health_status "健康状態"
        char(1) relationship_status "人間関係"
        text failure_feedback "失敗・反省点"
        text impression "所感"
        timestamp created_at "作成日時"
        timestamp updated_at "更新日時"
    }

    SALES_INFO {
        integer sales_info_id PK "営業情報ID"
        integer weekly_report_id FK "週報ID"
        char(1) sales_info_source "営業情報の情報源"
        char(1) sales_info_method "営業情報の入手方法"
        text sales_info_content "営業情報内容"
    }

    COMPANION_EMPLOYEE_INFO {
        integer companion_employee_id PK "同行社員情報ID"
        integer weekly_report_id FK "週報ID"
        varchar(10) emp_id FK "社員ID"
        text employee_info "社員情報"
    }

    TEAM_MST ||--o{ EMPLOYEE_MST : "所属"
    ROLE_MST ||--o{ EMPLOYEE_MST : "役職"

    EMPLOYEE_MST ||--|| EMPLOYEE_AUTH : "認証情報"

    EMPLOYEE_MST ||--o{ DAILY_REPORT : "日報作成"
    EMPLOYEE_MST ||--o{ DAILY_REPORT : "営業担当"

    EMPLOYEE_MST ||--o{ WEEKLY_REPORT : "週報作成"
    EMPLOYEE_MST ||--o{ WEEKLY_REPORT : "営業担当"
    EMPLOYEE_MST ||--o{ WEEKLY_REPORT : "チームリーダー"

    WEEKLY_REPORT ||--o{ SALES_INFO : "営業情報"
    WEEKLY_REPORT ||--o{ COMPANION_EMPLOYEE_INFO : "同行社員情報"
    EMPLOYEE_MST ||--o{ COMPANION_EMPLOYEE_INFO : "同行社員"
```
